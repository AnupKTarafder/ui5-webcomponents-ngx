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
import { ProxyInputs, ProxyOutputs } from '../../utils';
import { GdsAlert } from '@sebgroup/green-core/components/alert/alert.js';

@ProxyInputs([
  'variant',
  'label',
  'role',
  'dismissible',
  'timeout',
  'buttonLabel',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-close: ui5GdsClose',
  'gds-action: ui5GdsAction',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-alert',
  template: '<ng-content></ng-content>',
  inputs: [
    'variant',
    'label',
    'role',
    'dismissible',
    'timeout',
    'buttonLabel',
    'gdsElementName',
  ],
  outputs: [
    'ui5GdsClose',
    'ui5GdsAction',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsAlert',
})
class GdsAlertComponent {
  /**
        The variant of the alert, which determines its appearance and icon.
        */
  variant!: 'information' | 'notice' | 'positive' | 'warning' | 'negative';
  /**
        The label for the alert, used for accessibility purposes.
This needs be set to something relevant to the content of the alert.
        */
  label!: string;
  /**
        The role of the alert, which can be 'alert' or 'status'.
'alert' is used for critical messages that require immediate attention,
while 'status' is for informational messages. These corresponds to the
ARIA roles, which you can read more about on MDN:
https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role
https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role
        */
  role!: 'alert' | 'status';
  /**
        The dismissibility of the alert, which determines whether it can be closed by the user.
        */
  @InputDecorator({ transform: booleanAttribute })
  dismissible!: boolean;
  /**
        The time in milliseconds after which the alert will automatically dismiss itself.
Set to 0 to disable auto-dismiss.
        */
  timeout!: number;
  /**
        The text for the action button, if provided.
If not set, no action button will be rendered.
        */
  buttonLabel!: string;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when alert is dismissed
    */
  ui5GdsClose!: EventEmitter<any>;
  /**
     Fired when action button is clicked
    */
  ui5GdsAction!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**

    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsAlert> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsAlert {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsAlertComponent };
