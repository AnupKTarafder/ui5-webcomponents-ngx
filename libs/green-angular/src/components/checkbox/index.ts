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
import '@sebgroup/green-core/components/checkbox/checkbox-group/checkbox-group.component';
import { GdsCheckboxGroup } from '@sebgroup/green-core/components/checkbox/checkbox-group/checkbox-group.component';
@ProxyInputs([
  'size',
  'direction',
  'supportingText',
  'showExtendedSupportingText',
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
  'gds-validity-state: ui5GdsValidityState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-checkbox-group',
  template: '<ng-content></ng-content>',
  inputs: [
    'size',
    'direction',
    'supportingText',
    'showExtendedSupportingText',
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
  outputs: ['ui5GdsValidityState', 'ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsCheckboxGroup',
})
class GdsCheckboxGroupComponent {
  /**
        Controls the font-size of label and supporting text on group form control header and single checkbox buttons respectively.
        */
  size!: 'large' | 'small';
  /**
        The direction in which checkbox buttons are displayed.
        */
  direction!: 'row' | 'column';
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
        Get or set the value of the form control.
        */
  value!: string[];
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

  private elementRef: ElementRef<GdsCheckboxGroup> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsCheckboxGroup {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsCheckboxGroupComponent };
