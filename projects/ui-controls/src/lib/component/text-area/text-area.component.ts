import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewContainerRef,
  OnInit,
  ElementRef,
  Optional,
  Self,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MentionConfig, MentionModule } from 'angular-mentions';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subject, takeUntil } from 'rxjs';
import {
  AbbreviationEntry,
  ARABIC_LANGUAGE,
  UiUtilitiesModule,
  AbbreviationMentionConfig,
} from '../../utilities';
import { PreventClipboardDirective } from '../../directive/prevent-clipboard.directive';
import { Language } from '../../models/language-model';
import { BaseControlValueAccessor } from '../base-control-value-accessor.directive';
import { TextFieldModule } from '@angular/cdk/text-field';

@Component({
  selector: 'ui-text-area',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    MentionModule,
    PreventClipboardDirective,
    UiUtilitiesModule,
    TextFieldModule,
  ],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextAreaComponent extends BaseControlValueAccessor<any> implements OnInit {
  container!: ViewContainerRef;
  /** HTML id for the select element */
  protected rawInputId: string = '';

  /**
   * Identifier assigned to the inner control; combined with idPrefix when supplied.
   * @type string
   * @remarks Required Angular input; provide a stable identifier.
   */
  @Input({ required: true })
  set inputId(id: string) {
    this.rawInputId = id || '';
    this.configureId();
  }
  get inputId(): string {
    return this.rawInputId;
  }
  /** Indicates whether expandable view is active */
  public expandInput: boolean = false;
  /** Show the optional inline editor expansion action. */
  @Input() showExpandButton = false;

  /**
   * Enables or disables textarea resize
   * @default false
   * @type boolean
   * @remarks Retained input; no consumer of this setting is present in the supplied class/template.
   */
  @Input() resize: boolean = false;

  /**
   * Clipboard restriction flag retained with its current wiring. The local uiPreventClipboard directive blocks copy, cut, and paste when true.
   * @default false
   * @type boolean
   */
  @Input() preventCopyPasteCut: boolean = false;

  /**
   * Minimum visible textarea rows passed to the existing textarea configuration.
   * @default 2
   * @type number
   * @renamedFrom minRow
   */
  @Input() minRows: number = 2;

  /**
   * Maximum textarea rows passed to the existing textarea configuration.
   * @default 2
   * @type number
   * @renamedFrom maxRow
   */
  @Input() maxRows: number = 2;

  /**
   * Textarea column count passed to the native cols attribute.
   * @default 0
   * @type number
   * @renamedFrom numCols
   */
  @Input() columns: number = 0;

  /**
   * Label text or translation key displayed for this control.
   * @default ''
   * @type string
   */
  @Input() label: string = '';

  /**
   * Maximum allowed characters
   * @default 0
   * @type number
   * @renamedFrom limit
   */
  @Input() maxLength: number = 0;

  /**
   * Controls display of the existing character-count indicator.
   * @default true
   * @type boolean
   * @renamedFrom displayCharactersStats
   */
  @Input() showCharacterCount: boolean = true;

  /**
   * Internal model getter/setter backed by the shared control value.
   */
  get modelValue(): any {
    return this.value;
  }
  set modelValue(val: any) {
    this.value = val;
  }

  /**
   * Error message or translation key displayed when validation fails.
   * @default ''
   * @type string
   */
  @Input() errorMessage: string = '';

  /**
   * Marks this control as required in its existing template; parent-form validators remain separately configured.
   * @default false
   * @type boolean
   */
  @Input() required: boolean = false;

  /**
   * Shows the remaining-character indicator when the existing focus/maxLength conditions allow it.
   * @default false
   * @type boolean
   * @renamedFrom showRemainingWordsStatus
   */
  @Input() showRemainingCharacters: boolean = false;

  /**
   * Consumer-defined field identifier included in event metadata. Existing event payload key names are preserved.
   * @type string | number | undefined
   * @renamedFrom textFieldName
   */
  @Input() fieldName: string | number | undefined;

  /**
   * Hint text or translation key displayed while the control is empty.
   * @default ''
   * @type string
   */
  @Input() placeholder: string = '';

  /**
   * Requests the existing read-only behavior without disabling the parent form control.
   * @default false
   * @type boolean
   */
  @Input() readonly: boolean = false;

  /**
   * Mention list for @ mentions
   * @default []
   */
  @Input() mentionsList: any = [];

  /**
   * Mention configuration
   * @default { labelKey: 'abbreviation', mentionSelect: this.onMentionSelect }
   * @type MentionConfig
   */
  @Input() mentionConfig: MentionConfig = {
    labelKey: 'abbreviation',
    mentionSelect: this.onMentionSelect,
  };

  /**
   * Enables abbreviation highlight textarea
   * @default false
   * @type boolean
   */
  @Input() useAbbreviationHighlight: boolean = false;

  /**
   * Allowed abbreviations
   * @default []
   * @type AbbreviationEntry[]
   */
  @Input() abbreviationList: AbbreviationEntry[] = [];

  /**
   * Passes the Arabic typing flag to the existing utility directive.
   * @default false
   * @type boolean
   * @renamedFrom appToArabic
   */
  @Input() enableArabicInput: boolean = false;

  /**
   * Restricted words list
   * @default []
   * @type AbbreviationEntry[]
   */
  @Input() restrictedWords: AbbreviationEntry[] = [];

  /**
   * Optional replacement configuration for abbreviation mentions; null uses the component-built configuration.
   * @default null
   * @type AbbreviationMentionConfig[] | null
   * @renamedFrom yarMentionConfig
   */
  @Input() abbreviationMentionConfig: AbbreviationMentionConfig[] | null = null;

  /**
   * Trims leading and trailing whitespace when the textarea loses focus.
   * @default false
   * @type boolean
   * @renamedFrom fieldTrim
   */
  @Input() trimOnBlur: boolean = false;

  /**
   * Value written to the existing ChatGptAttr DOM attribute for field discovery.
   * @default ''
   * @type string
   * @renamedFrom chatGptAttr
   */
  @Input() assistantFieldId: string = '';

  public selectedLanguage!: Language;
  public arabicLanguage: string = ARABIC_LANGUAGE;
  public isFocused = false;
  /** @deprecated Use isFocused when inspecting focus state. */
  public get showWordsLimitLabel(): boolean {
    return this.isFocused;
  }
  public set showWordsLimitLabel(value: boolean) {
    this.isFocused = value;
  }
  public get shouldShowRemainingCharacters(): boolean {
    return this.showRemainingCharacters && this.isFocused && this.maxLength > 0;
  }
  public get characterCount(): number {
    return this.modelValue?.length ?? 0;
  }
  public get remainingCharacters(): number {
    return Math.max(0, this.maxLength - this.characterCount);
  }
  public abbreviationHighlightMentionList: AbbreviationMentionConfig[] = [];

  /**
   * Emits the existing value-change payload; remains separate from modelChange.
   * @payload any
   * @remarks Payload shape is unchanged; see the emitting handler for field metadata.
   * @renamedFrom inputChangeValue
   */
  @Output() valueChanged: EventEmitter<any> = new EventEmitter<any>();

  /**
   * Reserved output retained for API compatibility. No emission site exists in the supplied implementation.
   * @payload any
   * @renamedFrom expandButtonClickcallback
   */
  @Output() expandRequested: EventEmitter<any> = new EventEmitter<any>();

  /**
   * Emits from the existing input/change handler.
   * @payload any
   * @remarks Payload shape is unchanged; see the emitting handler for field metadata.
   * @renamedFrom onInputChange
   */
  @Output() inputChanged: EventEmitter<any> = new EventEmitter<any>();

  /**
   * Emits when an abbreviation is picked from the mention list
   * @payload any
   */
  @Output() itemSelected: EventEmitter<any> = new EventEmitter<any>();
  constructor(
    @Optional() @Self() public override ngControl: NgControl,
    private changeDetectorRef: ChangeDetectorRef,
  ) {
    super(ngControl, changeDetectorRef);
  }

  /**
   * Returns shared field information
   *
   * @returns Object containing model value and field name
   */
  private fieldInfo() {
    return {
      modelValue: this.modelValue,
      fieldName: this.fieldName,
    };
  }

  public get onChange(): (value: any) => void {
    return this.onChangeCallback;
  }
  public set onChange(fn: (value: any) => void) {
    this.onChangeCallback = fn;
  }

  public get onTouched(): () => void {
    return this.onTouchedCallback;
  }
  public set onTouched(fn: () => void) {
    this.onTouchedCallback = fn;
  }

  /**
   * Initializes subscriptions and mention configuration
   *
   * @returns void
   */
  ngOnInit(): void {
    if (this.useAbbreviationHighlight && this.mentionsList?.length) {
      this.abbreviationHighlightMentionList = [
        {
          items: this.mentionsList,
          triggerChar: '@',
          isShortCut: false,
        },
      ];
    }
  }

  /**
   * Emits value changes and updates form control
   *
   * @returns void
   */
  public updateChanges() {
    this.commitValue(this.modelValue);
    this.valueChanged.emit({
      value: this.modelValue,
      textFieldName: this.fieldName,
      labelField: this.label,
    });
  }

  /**
   * Handles native textarea input change
   *
   * @param e - Keyboard or input event
   * @returns void
   */
  public changeTextareaValue(e: Event) {
    const target = e.target as HTMLTextAreaElement | null;
    this.modelValue = target?.value ?? '';

    this.inputChanged.emit({
      ...this.fieldInfo(),
      ...{ changeEvent: e },
    });
  }

  /**
   * Writes value from form control
   *
   * @param value - Incoming value
   * @returns void
   */
  public override writeValue(value: any): void {
    super.writeValue(value ?? '');
  }

  /**
   * Shows remaining characters on focus
   *
   * @returns void
   */
  public onTextAreaFocus() {
    this.showWordsLimitLabel = true;
  }

  /**
   * Hides remaining characters on blur
   *
   * @returns void
   */
  public onTextAreaBlur() {
    this.showWordsLimitLabel = false;
    if (this.trimOnBlur && typeof this.modelValue === 'string') {
      const trimmed = this.modelValue.trim();
      if (trimmed !== this.modelValue) {
        this.modelValue = trimmed;
        this.updateChanges();
      }
    }
  }
  /** Toggle the inline expanded editor and notify consumers. */
  public openExpandableTextArea(): void {
    this.expandButton();
  }
  public expandButton(): void {
    if (this.disabled) return;
    this.expandInput = !this.expandInput;
    this.expandRequested.emit({ expanded: this.expandInput, value: this.modelValue });
  }

  /**
   * Handles mention selection
   *
   * @param selection - Selected mention object
   * @returns string - Inserted mention text
   */
  public onMentionSelect(selection: { remarks: string }): string {
    return selection?.remarks;
  }
}
