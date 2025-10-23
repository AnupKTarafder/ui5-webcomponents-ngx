import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input as InputDecorator,
  NgZone,
  booleanAttribute,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/datepicker/datepicker.component';
import { GdsDatepicker } from '@sebgroup/green-core/components/datepicker/datepicker.component';
@ProxyInputs([
  'value',
  'min',
  'max',
  'open',
  'supportingText',
  'size',
  'plain',
  'showWeekNumbers',
  'hideLabel',
  'clearable',
  'hideTodayButton',
  'utcHours',
  'dateformat',
  'disabledWeekends',
  'disabledDates',
  'showExtendedSupportingText',
  'invalid',
  'required',
  'errorMessage',
  'invalid',
  'label',
  'name',
  'disabled',
  'gdsElementName',
])
@ProxyOutputs([
  'change: ui5Change',
  'gds-ui-state: ui5GdsUiState',
  'gds-validity-state: ui5GdsValidityState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-datepicker',
  template: '<ng-content></ng-content>',
  inputs: [
    'value',
    'min',
    'max',
    'open',
    'supportingText',
    'size',
    'plain',
    'showWeekNumbers',
    'hideLabel',
    'clearable',
    'hideTodayButton',
    'utcHours',
    'dateformat',
    'disabledWeekends',
    'disabledDates',
    'showExtendedSupportingText',
    'invalid',
    'required',
    'errorMessage',
    'invalid',
    'label',
    'name',
    'disabled',
    'gdsElementName',
  ],
  outputs: [
    'ui5Change',
    'ui5GdsUiState',
    'ui5GdsValidityState',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsDatepicker',
})
class GdsDatepickerComponent {
  /**
        The Date value of the datepicker. This can be set to undefined to clear the datepicker.
This can be a string if set via the value attribute in markup, or via the setAttribute DOM API.
        */
  value!: Date | undefined;
  /**
        The minimum date that can be selected.
        */
  min!: any;
  /**
        The maximum date that can be selected.
        */
  max!: any;
  /**
        Controls whether the datepicker popover is open.
        */
  @InputDecorator({ transform: booleanAttribute })
  open!: boolean;
  /**
        The supporting text displayed between the label and the field itself
        */
  supportingText!: string;
  /**
        Whether to use the small variant of the datepicker field.
        */
  size!: 'large' | 'small';
  /**
        Hides the header and the footer, while still keeping the accessible label

Always set the `label` attribute, and if you need to hide it, add this attribute and keep `label` set.
        */
  @InputDecorator({ transform: booleanAttribute })
  plain!: boolean;
  /**
        Whether to show a column of week numbers in the calendar.
        */
  @InputDecorator({ transform: booleanAttribute })
  showWeekNumbers!: boolean;
  /**
        Whether to hide the label above the input field.
        */
  @InputDecorator({ transform: booleanAttribute })
  hideLabel!: boolean;
  /**
        Whether the Clear button is shown under the calendar.
        */
  @InputDecorator({ transform: booleanAttribute })
  clearable!: boolean;
  /**
        Whether to hide the Today button under the calendar.
        */
  @InputDecorator({ transform: booleanAttribute })
  hideTodayButton!: boolean;
  /**
        Controls the time component of dates selected in the calendar popover or spinbuttons in the field.

The time will be set in UTC.
        */
  utcHours!: any;
  /**
        The date format to use. Accepts a string with the characters `y`, `m` and `d` in any order, separated by a delimiter.
For example, `y-m-d` or `d/m/y`. All three characters must be present.

This will determine the structure of the input field.

Defaults to `y-m-d`.
        */
  dateformat!: any;
  /**
        Whether to disable weekends in the calendar.
        */
  @InputDecorator({ transform: booleanAttribute })
  disabledWeekends!: boolean;
  /**
        An array of dates that should be disabled in the calendar.
        */
  disabledDates!: Date[] | undefined;
  /**
        Whether the supporting text should be displayed or not.
        */
  @InputDecorator({ transform: booleanAttribute })
  showExtendedSupportingText!: boolean;
  /**
        Validation state of the form control. Setting this to true triggers the invalid state of the control.
        */
  invalid!: any;
  /**
        The required attribute can be used to communicate to users of assistive technology that the control is required. Validation still needs to be done in a validator or equivalent.
        */
  @InputDecorator({ transform: booleanAttribute })
  required!: boolean;
  /**
        This can be used to manually control the error message that will be displayed
when the control is invalid.
        */
  errorMessage!: string;
  /**
        Validation state of the form control. Setting this to true triggers the invalid state of the control.
        */
  invalid!: any;
  /**
        The label of the form control.
        */
  label!: string;
  /**
        
        */
  name!: string;
  /**
        If the input is Disabled
        */
  @InputDecorator({ transform: booleanAttribute })
  disabled!: boolean;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the value of the dropdown is changed through user interaction (not when value prop is set programatically).
    */
  ui5Change!: EventEmitter<any>;
  /**
     Fired when the dropdown is opened or closed.
    */
  ui5GdsUiState!: EventEmitter<any>;
  /**
     Dispatched when the validity state of the form control is changed by a validator.
    */
  ui5GdsValidityState!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsDatepicker> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsDatepicker {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsDatepickerComponent };
