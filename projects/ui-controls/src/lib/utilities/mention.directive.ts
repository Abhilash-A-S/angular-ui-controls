import {
  Component,
  ComponentRef,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  ViewContainerRef,
  inject,
} from '@angular/core';

export interface MentionConfig {
  items?: any[];
  triggerChar?: string;
  labelKey?: string;
  disableSearch?: boolean;
  maxItems?: number;
  mentionSelect?: (item: any) => string;
  mentions?: MentionConfig[];
}

@Component({
  selector: 'ui-mention-list',
  standalone: true,
  template: `
    @if (items.length) {
      <ul class="ui-mention-menu" role="listbox">
        @for (item of items; track $index) {
          <li
            role="option"
            [class.active]="$index === activeIndex"
            [attr.aria-selected]="$index === activeIndex"
            (mousedown)="$event.preventDefault(); selectItem.emit(item)"
          >
            {{ labelFor(item) }}
          </li>
        }
      </ul>
    }
  `,
  styles: [
    `
      .ui-mention-menu {
        position: absolute;
        z-index: 1000;
        min-width: 180px;
        max-height: 220px;
        overflow-y: auto;
        margin: 4px 0 0;
        padding: 4px;
        list-style: none;
        border-radius: 8px;
        background: var(--mat-sys-surface-container-high, #ffffff);
        color: var(--mat-sys-on-surface, #0f172a);
        border: 1px solid var(--mat-sys-outline-variant, #cbd5e1);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
      }
      .ui-mention-menu li {
        padding: 6px 10px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 14px;
      }
      .ui-mention-menu li.active,
      .ui-mention-menu li:hover {
        background: color-mix(in srgb, var(--mat-sys-primary, #155db5) 14%, transparent);
      }
    `,
  ],
})
export class MentionListComponent {
  items: any[] = [];
  labelKey = 'label';
  activeIndex = 0;
  @Output() selectItem = new EventEmitter<any>();

  labelFor(item: any): string {
    if (item && typeof item === 'object') {
      return String(item[this.labelKey] ?? item.label ?? item.abbreviation ?? '');
    }
    return String(item ?? '');
  }
}

/** Angular-22-compatible mention directive replacing legacy angular-mentions (which used removed ComponentFactoryResolver). */
@Directive({
  selector: '[mention], [mentionConfig]',
  standalone: true,
})
export class MentionDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLInputElement | HTMLTextAreaElement>);
  private readonly vcr = inject(ViewContainerRef);

  @Input() mention: any[] = [];
  @Input() mentionConfig: MentionConfig = {};
  @Output() itemSelected = new EventEmitter<any>();
  @Output() searchTerm = new EventEmitter<string>();
  @Output() opened = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  private listRef: ComponentRef<MentionListComponent> | null = null;
  private activeConfig: MentionConfig | null = null;
  private triggerStart = -1;

  @HostListener('input')
  onInput(): void {
    const native = this.el.nativeElement;
    const pos = native.selectionStart ?? native.value.length;
    const beforeCursor = native.value.slice(0, pos);
    const configs = this.resolvedConfigs();

    for (const cfg of configs) {
      const trigger = cfg.triggerChar ?? '@';
      const idx = beforeCursor.lastIndexOf(trigger);
      if (idx >= 0 && (idx === 0 || /\s/.test(beforeCursor[idx - 1]))) {
        const query = beforeCursor.slice(idx + trigger.length);
        if (!/\s/.test(query)) {
          this.activeConfig = cfg;
          this.triggerStart = idx;
          this.showList(cfg, query);
          return;
        }
      }
    }
    this.hideList();
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.listRef) return;
    const comp = this.listRef.instance;
    if (!comp.items.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      comp.activeIndex = (comp.activeIndex + 1) % comp.items.length;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      comp.activeIndex = (comp.activeIndex - 1 + comp.items.length) % comp.items.length;
    } else if (event.key === 'Enter' || event.key === 'Tab') {
      event.preventDefault();
      this.pickItem(comp.items[comp.activeIndex]);
    } else if (event.key === 'Escape') {
      this.hideList();
    }
  }

  @HostListener('blur')
  onBlur(): void {
    setTimeout(() => this.hideList(), 150);
  }

  private resolvedConfigs(): MentionConfig[] {
    if (this.mentionConfig?.mentions?.length) {
      return this.mentionConfig.mentions;
    }
    const items = this.mentionConfig?.items ?? this.mention ?? [];
    return [{ ...this.mentionConfig, items }];
  }

  private showList(cfg: MentionConfig, query: string): void {
    const labelKey = cfg.labelKey ?? 'label';
    const q = query.toLowerCase();
    const rawItems = cfg.items ?? [];
    const filtered = cfg.disableSearch
      ? rawItems
      : rawItems.filter((item) => {
          const text =
            item && typeof item === 'object'
              ? String(item[labelKey] ?? item.label ?? '')
              : String(item ?? '');
          return text.toLowerCase().includes(q);
        });
    const maxItems = cfg.maxItems ?? 10;
    const items = filtered.slice(0, maxItems);
    this.searchTerm.emit(query);

    if (!items.length) {
      this.hideList();
      return;
    }

    if (!this.listRef) {
      this.listRef = this.vcr.createComponent(MentionListComponent);
      this.listRef.instance.selectItem.subscribe((item: any) => this.pickItem(item));
      this.opened.emit();
    }
    this.listRef.instance.labelKey = labelKey;
    this.listRef.instance.items = items;
    this.listRef.instance.activeIndex = 0;
    this.listRef.changeDetectorRef.markForCheck();
  }

  private pickItem(item: any): void {
    const cfg = this.activeConfig;
    if (!cfg || this.triggerStart < 0) return;
    const native = this.el.nativeElement;
    const pos = native.selectionStart ?? native.value.length;
    const labelKey = cfg.labelKey ?? 'label';
    const inserted = cfg.mentionSelect
      ? cfg.mentionSelect(item)
      : String(item && typeof item === 'object' ? (item[labelKey] ?? item.label ?? '') : item);

    const nextValue = native.value.slice(0, this.triggerStart) + inserted + native.value.slice(pos);
    native.value = nextValue;
    const nextPos = this.triggerStart + inserted.length;
    native.setSelectionRange?.(nextPos, nextPos);
    native.dispatchEvent(new Event('input', { bubbles: true }));
    this.itemSelected.emit(item);
    this.hideList();
  }

  private hideList(): void {
    if (this.listRef) {
      this.listRef.destroy();
      this.listRef = null;
      this.activeConfig = null;
      this.triggerStart = -1;
      this.closed.emit();
    }
  }

  ngOnDestroy(): void {
    this.hideList();
  }
}
