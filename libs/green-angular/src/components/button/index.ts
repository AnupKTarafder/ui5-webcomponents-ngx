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
import '@sebgroup/green-core/components/button/button.component';
import { GdsButton } from '@sebgroup/green-core/components/button/button.component';
@ProxyInputs([
  'disabled',
  'type',
  'rank',
  'variant',
  'size',
  'label',
  'href',
  'target',
  'rel',
  'download',
  'invalid',
  'required',
  'errorMessage',
  'invalid',
  'value',
  'name',
  'gdsElementName',
])
@ProxyOutputs([
  'click: ui5Click',
  'gds-validity-state: ui5GdsValidityState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-button',
  template: '<ng-content></ng-content>',
  inputs: [
    'disabled',
    'type',
    'rank',
    'variant',
    'size',
    'label',
    'href',
    'target',
    'rel',
    'download',
    'invalid',
    'required',
    'errorMessage',
    'invalid',
    'value',
    'name',
    'gdsElementName',
  ],
  outputs: [
    'ui5Click',
    'ui5GdsValidityState',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsButton',
})
class GdsButtonComponent {
  /**
        Whether the button is disabled.
        */
  @InputDecorator({ transform: booleanAttribute })
  disabled!: boolean;
  /**
        The type of the button.
        */
  type!: HTMLButtonElement['type'] | undefined;
  /**
        The rank of the button. Defaults to "primary".
        */
  rank!: 'primary' | 'secondary' | 'tertiary';
  /**
        Defines which variant the button belongs to. Defaults to "neutral".
        */
  variant!:
    | 'brand'
    | 'neutral'
    | 'positive'
    | 'negative'
    | 'notice'
    | 'warning';
  /**
        Sets the size of the button. Defaults to "medium".
        */
  size!: 'xs' | 'small' | 'medium' | 'large';
  /**
        The label of the button. Use this to add an accessible label to the button when no text is provided in the default slot.
        */
  label!: string;
  /**
        When set, the underlying button will be rendered as an anchor element.
        */
  href!: string;
  /**
        Where to display the linked URL. Only used when href is present.
        */
  target!: '_self' | '_blank' | '_parent' | '_top' | undefined;
  /**
        The relationship of the linked URL as space-separated link types. Only used when href is present. Defaults to "noreferrer noopener" for security reasons when target is set.
        */
  rel!: string | undefined;
  /**
        Causes the browser to treat the linked URL as a download. Can be used with or without a filename value. Only used when href is present.
        */
  download!: string | undefined;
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
        Get or set the value of the form control.
        */
  value!: any;
  /**
        
        */
  name!: string;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the button is clicked.
    */
  ui5Click!: EventEmitter<any>;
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

  private elementRef: ElementRef<GdsButton> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsButton {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsButtonComponent };
