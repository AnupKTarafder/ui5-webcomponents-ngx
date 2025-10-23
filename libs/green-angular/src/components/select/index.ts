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
import '@sebgroup/green-core/components/select/select.component';
import { GdsSelect } from '@sebgroup/green-core/components/select/select.component';
@ProxyInputs([
  'supportingText',
  'showExtendedSupportingText',
  'size',
  'plain',
  'value',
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
  'input: ui5Input',
  'gds-validity-state: ui5GdsValidityState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-select',
  template: '<ng-content></ng-content>',
  inputs: [
    'supportingText',
    'showExtendedSupportingText',
    'size',
    'plain',
    'value',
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
    'ui5Input',
    'ui5GdsValidityState',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsSelect',
})
class GdsSelectComponent {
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
        The value of the select element.
This property can be either a single value or an array of values, depending on the multiple attribute of the select element.

Only use this property, and not the value property of the wrapped select element.
        */
  value!: any;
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
     Fired when the selection changes with detail: { value: string }
    */
  ui5Change!: EventEmitter<void>;
  /**
     Fired on input with detail: { value: string }
    */
  ui5Input!: EventEmitter<void>;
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

  private elementRef: ElementRef<GdsSelect> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsSelect {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsSelectComponent };
