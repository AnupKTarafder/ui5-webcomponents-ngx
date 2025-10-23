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
import '@sebgroup/green-core/components/input/input.component';
import { GdsInput } from '@sebgroup/green-core/components/input/input.component';
@ProxyInputs([
  'supportingText',
  'showExtendedSupportingText',
  'clearable',
  'maxlength',
  'size',
  'plain',
  'type',
  'min',
  'max',
  'step',
  'autocapitalize',
  'autocorrect',
  'autocomplete',
  'autofocus',
  'enterkeyhint',
  'spellcheck',
  'inputmode',
  'invalid',
  'required',
  'errorMessage',
  'invalid',
  'label',
  'value',
  'name',
  'disabled',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-input-cleared: ui5GdsInputCleared',
  'gds-validity-state: ui5GdsValidityState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-input',
  template: '<ng-content></ng-content>',
  inputs: [
    'supportingText',
    'showExtendedSupportingText',
    'clearable',
    'maxlength',
    'size',
    'plain',
    'type',
    'min',
    'max',
    'step',
    'autocapitalize',
    'autocorrect',
    'autocomplete',
    'autofocus',
    'enterkeyhint',
    'spellcheck',
    'inputmode',
    'invalid',
    'required',
    'errorMessage',
    'invalid',
    'label',
    'value',
    'name',
    'disabled',
    'gdsElementName',
  ],
  outputs: [
    'ui5GdsInputCleared',
    'ui5GdsValidityState',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsInput',
})
class GdsInputComponent {
  /**
        The supporting text displayed between the label and the field.
This text provides additional context or information to the user.
        */
  supportingText!: string;
  /**
        Whether the supporting text should be displayed or not.
        */
  @InputDecorator({ transform: booleanAttribute })
  showExtendedSupportingText!: boolean;
  /**
        Whether the field should be clearable or not. Clearable fields will display a clear button when
the field has a value.
        */
  @InputDecorator({ transform: booleanAttribute })
  clearable!: boolean;
  /**
        The maximum number of characters allowed in the field.
        */
  maxlength!: number;
  /**
        Controls the font-size of texts and height of the field.
        */
  size!: 'large' | 'small';
  /**
        Hides the header and the footer, while still keeping the accessible label

Always set the `label` attribute, and if you need to hide it, add this attribute and keep `label` set.
        */
  @InputDecorator({ transform: booleanAttribute })
  plain!: boolean;
  /**
        The type of input. Works the same as a native `<input>` element, but only a subset of types are supported. Defaults
to `text`.
        */
  type!:
    | 'date'
    | 'datetime-local'
    | 'email'
    | 'number'
    | 'password'
    | 'search'
    | 'tel'
    | 'text'
    | 'time'
    | 'url';
  /**
        The input's minimum value. Only applies to date and number input types.
        */
  min!: number | string | undefined;
  /**
        The input's maximum value. Only applies to date and number input types.
        */
  max!: number | string | undefined;
  /**
        Specifies the granularity that the value must adhere to, or the special value `any` which means no stepping is
implied, allowing any numeric value. Only applies to date and number input types.
        */
  step!: number | 'any' | undefined;
  /**
        Controls whether and how text input is automatically capitalized as it is entered by the user.
        */
  autocapitalize!: 'off' | 'none' | 'on' | 'sentences' | 'words' | 'characters';
  /**
        Indicates whether the browser's autocorrect feature is on or off.
        */
  @InputDecorator({ transform: booleanAttribute })
  autocorrect!: boolean;
  /**
        Specifies what permission the browser has to provide assistance in filling out form field values. Refer to
[this page on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for available values.
        */
  autocomplete!: string | undefined;
  /**
        Indicates that the input should receive focus on page load.
        */
  @InputDecorator({ transform: booleanAttribute })
  autofocus!: boolean;
  /**
        Used to customize the label or icon of the Enter key on virtual keyboards.
        */
  enterkeyhint!:
    | 'enter'
    | 'done'
    | 'go'
    | 'next'
    | 'previous'
    | 'search'
    | 'send'
    | undefined;
  /**
        Enables spell checking on the input.
        */
  @InputDecorator({ transform: booleanAttribute })
  spellcheck!: boolean;
  /**
        Tells the browser what type of data will be entered by the user, allowing it to display the appropriate virtual
keyboard on supportive devices.
        */
  inputmode!:
    | 'none'
    | 'text'
    | 'decimal'
    | 'numeric'
    | 'tel'
    | 'search'
    | 'email'
    | 'url'
    | undefined;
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
        Get or set the value of the form control.
        */
  value!: string;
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
     Fired when the clear button is clicked.
    */
  ui5GdsInputCleared!: EventEmitter<any>;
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

  private elementRef: ElementRef<GdsInput> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsInput {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsInputComponent };
