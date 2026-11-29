import {
  Component,
  OnInit,
  inject,
  provideZoneChangeDetection,
  ChangeDetectionStrategy,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { DatePipe } from '@angular/common';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { provideTranslateService } from '@ngx-translate/core';
import {
  ActionMenuComponent,
  AdvancedSelectComponent,
  AutocompleteComponent,
  CheckboxComponent,
  DatePickerComponent,
  DateRangePickerComponent,
  DateTimePickerComponent,
  FileUploadComponent,
  NumberInputComponent,
  PasswordInputComponent,
  PdfViewerComponent,
  RadioButtonComponent,
  RichTextEditorComponent,
  SearchFilterComponent,
  SearchFilterValue,
  SearchInputComponent,
  SearchableSelectComponent,
  SegmentOption,
  SegmentedControlComponent,
  SelectionListComponent,
  SlideToggleComponent,
  TextAreaComponent,
  TextInputComponent,
  TimeInputComponent,
  TimePickerComponent,
} from 'angular-ui-controls';

type DemoCategory = 'all' | 'inputs' | 'selects' | 'datetime' | 'selection' | 'media';

interface ControlNavItem {
  id: string;
  label: string;
  category: Exclude<DemoCategory, 'all'>;
}

@Component({
  selector: 'demo-root',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    MatButtonModule,
    MatMenuModule,
    ActionMenuComponent,
    AdvancedSelectComponent,
    AutocompleteComponent,
    CheckboxComponent,
    DatePickerComponent,
    DateRangePickerComponent,
    DateTimePickerComponent,
    FileUploadComponent,
    NumberInputComponent,
    PasswordInputComponent,
    PdfViewerComponent,
    RadioButtonComponent,
    RichTextEditorComponent,
    SearchFilterComponent,
    SearchInputComponent,
    SearchableSelectComponent,
    SegmentedControlComponent,
    SelectionListComponent,
    SlideToggleComponent,
    TextAreaComponent,
    TextInputComponent,
    TimeInputComponent,
    TimePickerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './app.component.html',
})
class DemoComponent implements OnInit {
  theme: 'light' | 'dark' = 'light';
  activeCategory: DemoCategory = 'all';
  filterQuery = '';

  categories: { id: DemoCategory; label: string }[] = [
    { id: 'all', label: 'All (23)' },
    { id: 'inputs', label: 'Text & Search' },
    { id: 'selects', label: 'Selects' },
    { id: 'datetime', label: 'Date & Time' },
    { id: 'selection', label: 'Choices & Toggles' },
    { id: 'media', label: 'Files, Rich Text & PDF' },
  ];

  controlLinks: ControlNavItem[] = [
    { id: 'ctrl-text-input', label: 'Text input', category: 'inputs' },
    { id: 'ctrl-number-input', label: 'Number input', category: 'inputs' },
    { id: 'ctrl-password-input', label: 'Password input', category: 'inputs' },
    { id: 'ctrl-search-input', label: 'Search input', category: 'inputs' },
    { id: 'ctrl-search-filter', label: 'Search filter', category: 'inputs' },
    { id: 'ctrl-text-area', label: 'Highlighted textarea', category: 'inputs' },
    { id: 'ctrl-autocomplete', label: 'Autocomplete', category: 'selects' },
    { id: 'ctrl-searchable-select', label: 'Searchable select', category: 'selects' },
    { id: 'ctrl-advanced-select', label: 'Advanced select', category: 'selects' },
    { id: 'ctrl-date-picker', label: 'Date picker', category: 'datetime' },
    { id: 'ctrl-date-range-picker', label: 'Date range picker', category: 'datetime' },
    { id: 'ctrl-date-time-picker', label: 'Date time picker', category: 'datetime' },
    { id: 'ctrl-time-picker', label: 'Time picker', category: 'datetime' },
    { id: 'ctrl-time-input', label: 'Time input', category: 'datetime' },
    { id: 'ctrl-checkbox', label: 'Checkbox', category: 'selection' },
    { id: 'ctrl-slide-toggle', label: 'Slide toggle', category: 'selection' },
    { id: 'ctrl-radio-button', label: 'Radio button', category: 'selection' },
    { id: 'ctrl-segmented-control', label: 'Segmented control', category: 'selection' },
    { id: 'ctrl-selection-list', label: 'Selection list', category: 'selection' },
    { id: 'ctrl-action-menu', label: 'Action menu', category: 'media' },
    { id: 'ctrl-file-upload', label: 'File upload', category: 'media' },
    { id: 'ctrl-rich-text-editor', label: 'Rich text editor', category: 'media' },
    { id: 'ctrl-pdf-viewer', label: 'PDF viewer', category: 'media' },
  ];

  name = '';
  quantity = 1;
  password = '';
  searchText = '';
  searchFilter: SearchFilterValue | null = { searchVal: '', selectVal: null };
  department: number | null = null;
  advancedDepartments: number[] = [];
  country: string | null = null;
  date: Date | null = null;
  dateRange: { start: Date | null; end: Date | null } = { start: null, end: null };
  dateTime: Date | null = null;
  time = '';
  timePicker = '';
  updates = false;
  notificationsEnabled = true;
  priority = 'medium';
  segment = 'daily';
  selectedFeatures: string[] = ['dark-mode'];
  uploadedFiles: File[] | File | null = null;
  richContent =
    (typeof localStorage !== 'undefined'
      ? localStorage.getItem('ui-controls-editor-draft')
      : null) ?? '<p>Rich text <strong>content</strong>.</p>';
  draftStatus = '';
  notes = 'API integration';
  lastAction = '';
  pdfUrl = '';
  readonly optionRowHeight = toSignal(
    inject(BreakpointObserver)
      .observe('(pointer: coarse)')
      .pipe(map(({ matches }) => (matches ? 48 : 46))),
    { initialValue: 46 },
  );

  departments = [
    { id: 1, name: 'Engineering' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Support' },
    ...Array.from({ length: 75 }, (_, i) => ({ id: i + 4, name: 'Regional office ' + (i + 1) })),
  ];
  groupedRoles = [
    {
      groupName: 'Engineering',
      items: [
        { id: 101, name: 'Frontend' },
        { id: 102, name: 'Backend' },
      ],
    },
    {
      groupName: 'Product',
      items: [
        { id: 201, name: 'Designer' },
        { id: 202, name: 'PM' },
        ...Array.from({ length: 75 }, (_, index) => ({
          id: 203 + index,
          name: `Product role ${index + 1}`,
        })),
      ],
    },
  ];
  countries = [
    { code: 'IN', label: 'India' },
    { code: 'US', label: 'United States' },
    { code: 'DE', label: 'Germany' },
    { code: 'JP', label: 'Japan' },
  ];
  priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ];
  segmentOptions: SegmentOption[] = [
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
  ];
  featureOptions = [
    { id: 'dark-mode', name: 'Dark mode' },
    { id: 'email-digest', name: 'Email digest' },
    { id: 'audit-log', name: 'Audit log' },
  ];
  menuItems = [
    { label: 'Edit', action: 'edit' },
    { label: 'Duplicate', action: 'duplicate' },
    { label: 'Archive', action: 'archive', disabled: true },
  ];
  abbreviations = [{ abbreviation: 'API', remarks: 'Application Programming Interface' }];
  restricted = [{ word: 'restricted' }];

  ngOnInit(): void {
    const saved =
      typeof localStorage !== 'undefined' ? localStorage.getItem('ui-demo-theme') : null;
    if (saved === 'dark' || saved === 'light') {
      this.applyTheme(saved);
    } else if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ) {
      this.applyTheme('dark');
    } else {
      this.applyTheme('light');
    }
  }

  toggleTheme(): void {
    this.applyTheme(this.theme === 'light' ? 'dark' : 'light');
  }

  private applyTheme(next: 'light' | 'dark'): void {
    this.theme = next;
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('ui-demo-theme', next);
    }
  }

  get visibleNavLinks(): ControlNavItem[] {
    return this.controlLinks.filter((item) => this.isVisible(item.category, item.label));
  }

  isVisible(category: Exclude<DemoCategory, 'all'>, keywords: string): boolean {
    const catMatch = this.activeCategory === 'all' || this.activeCategory === category;
    if (!catMatch) return false;
    const q = this.filterQuery.trim().toLowerCase();
    return !q || keywords.toLowerCase().includes(q);
  }

  jumpToControl(id: string): void {
    if (typeof document === 'undefined') return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  uploadedFileLabel(): string {
    if (!this.uploadedFiles) return 'None';
    const list = Array.isArray(this.uploadedFiles) ? this.uploadedFiles : [this.uploadedFiles];
    return list.length ? list.map((file) => file.name).join(', ') : 'None';
  }

  advancedSelectionLabel(): string {
    if (!this.advancedDepartments?.length) return 'None';
    return this.advancedDepartments
      .map((item: unknown) => {
        if (item && typeof item === 'object') {
          const obj = item as { name?: string; id?: number | string };
          return obj.name && obj.id != null
            ? `${obj.name} (${obj.id})`
            : String(obj.name ?? obj.id ?? '');
        }
        return String(item);
      })
      .join(', ');
  }

  saveDraft(): void {
    try {
      localStorage.setItem('ui-controls-editor-draft', this.richContent);
      this.draftStatus = 'Draft saved in this browser.';
    } catch {
      this.draftStatus = 'Browser storage is unavailable.';
    }
  }

  loadSamplePdf(): void {
    this.pdfUrl = new URL('sample.pdf', document.baseURI).href;
  }
}

bootstrapApplication(DemoComponent, {
  providers: [
    provideZoneChangeDetection(),
    provideAnimationsAsync(),
    provideHttpClient(withXhr()),
    provideTranslateService({ lang: 'en', fallbackLang: 'en' }),
  ],
}).catch(console.error);
