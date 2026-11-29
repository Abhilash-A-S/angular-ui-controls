import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  Optional,
  Self,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { TranslateModule } from '@ngx-translate/core';
import {
  RadioButtonFieldInfo,
  RadioButtonInputEvent,
  RadioButtonModelChangeEvent,
  RadioButtonOption,
} from './radio-button.interface';
import { BaseControlValueAccessor } from 'angular-ui-controls/forms';

@Component({
  selector: 'ui-radio-group, ui-radio-button',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatRadioModule, TranslateModule],
  templateUrl: './radio-button.component.html',
  styleUrl: './radio-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadioButtonComponent extends BaseControlValueAccessor<any> {
  /** HTML id attribute for the radio button group */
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

  /**
   * Label text or translation key displayed for this control.
   * @default ''
   * @type string
   */
  @Input() label: string = '';

  /**
   * Property name read from an option object to obtain its visible label.
   * @default ''
   * @type string
   * @renamedFrom displayLabelKey
   */
  @Input() labelKey: string = '';

  /**
   * Options rendered by the control; use the label/value key inputs for object options.
   * @default []
   * @type RadioButtonOption[]
   * @renamedFrom radioButtonsList
   */
  @Input() options: RadioButtonOption[] = [];

  /**
   * Error message displayed on validation failure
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
   * Consumer-defined field identifier included in event metadata. Existing event payload key names are preserved.
   * @type string | number
   * @renamedFrom textFieldName
   */
  @Input() fieldName!: string | number;

  /**
   * Property name used to identify or extract an option value.
   * @default ''
   * @type string
   * @renamedFrom idKey
   */
  @Input() valueKey: string = '';

  /**
   * Emits when the component model-change handler runs.
   * @payload RadioButtonModelChangeEvent
   * @remarks Payload shape is unchanged; see the emitting handler for field metadata.
   * @renamedFrom onModelChange
   */
  @Output() modelChange: EventEmitter<RadioButtonModelChangeEvent> =
    new EventEmitter<RadioButtonModelChangeEvent>();

  /**
   * Emits from the existing input/change handler.
   * @payload RadioButtonInputEvent
   * @remarks Payload shape is unchanged; see the emitting handler for field metadata.
   * @renamedFrom onInputChange
   */
  @Output() inputChanged: EventEmitter<RadioButtonInputEvent> =
    new EventEmitter<RadioButtonInputEvent>();

  /**
   * Internal model getter/setter backed by the shared control value.
   */
  get modelValue(): any {
    return this.value;
  }
  set modelValue(newValue: any) {
    if (newValue && this.valueKey) {
      this.value =
        newValue != null && typeof newValue === 'object' && this.valueKey in newValue
          ? newValue[this.valueKey]
          : newValue;
    } else {
      this.value = newValue;
    }
  }

  /** @deprecated Use value for direct component access. */
  get inputModelValue(): any {
    return this.value;
  }
  set inputModelValue(value: any) {
    this.value = value;
  }

  constructor(
    @Optional() @Self() public override ngControl: NgControl,
    private changeDetectorRef: ChangeDetectorRef,
  ) {
    super(ngControl, changeDetectorRef);
  }

  /**
   * Returns common field information
   * attached to emitted events.
   */
  private fieldInfo(): RadioButtonFieldInfo {
    let inputRef: Element | null = null;
    if (this.effectiveId) {
      inputRef = typeof document === 'undefined' ? null : document.getElementById(this.effectiveId);
    }
    return {
      ...(inputRef && { inputRef: inputRef }),
      modelValue: this.getModelValue(),
      textFieldName: this.fieldName,
    };
  }

  public onGroupChange(event: MatRadioChange): void {
    this.commitValue(event.value);
    this.modelValueChange(event.value);
  }

  /**
   * Emits when the selected radio value changes
   * @param modelChange - Updated selected value
   * @returns void (emits modelChange)
   */
  public modelValueChange(modelChange: RadioButtonOption): void {
    this.modelChange.emit({
      ...this.fieldInfo(),
      modelChangeEvent: modelChange,
      index: this.options.findIndex(
        (radioOption) =>
          (this.valueKey ? (radioOption as Record<string, any>)[this.valueKey] : radioOption) ===
          this.value,
      ),
    });
  }

  /**
   * Emits when a radio input change event occurs
   * @param changeValue - Input change event
   * @returns void (emits inputChanged)
   */
  public inputChange(changeValue: Event): void {
    this.inputChanged.emit({
      ...this.fieldInfo(),
      changeEvent: changeValue,
    });
  }
  getOptionValue(option: RadioButtonOption): any {
    return this.valueKey && typeof option === 'object' && option !== null
      ? option[this.valueKey]
      : option;
  }

  getOptionLabel(option: RadioButtonOption): any {
    return this.labelKey && typeof option === 'object' && option !== null
      ? option[this.labelKey]
      : option;
  }

  isOptionDisabled(option: RadioButtonOption): boolean {
    return typeof option === 'object' && option !== null ? Boolean(option['disabled']) : false;
  }

  getModelValue() {
    if (this.valueKey) {
      return (
        this.options.find(
          (radioOption) => (radioOption as Record<string, any>)[this.valueKey] === this.value,
        ) ?? this.value
      );
    }
    return this.value;
  }
}
