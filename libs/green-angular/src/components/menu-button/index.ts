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
import '@sebgroup/green-core/components/menu-button/menu-button.component';
import { GdsMenuButton } from '@sebgroup/green-core/components/menu-button/menu-button.component';
@ProxyInputs([
  'disabled',
  'label',
  'href',
  'target',
  'rel',
  'download',
  'compact',
  'selected',
  'gdsElementName',
])
@ProxyOutputs([
  'click: ui5Click',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-menu-button',
  template: '<ng-content></ng-content>',
  inputs: [
    'disabled',
    'label',
    'href',
    'target',
    'rel',
    'download',
    'compact',
    'selected',
    'gdsElementName',
  ],
  outputs: ['ui5Click', 'ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsMenuButton',
})
class GdsMenuButtonComponent {
  /**
        Whether the menu-button is disabled.
        */
  @InputDecorator({ transform: booleanAttribute })
  disabled!: boolean;
  /**
        The label of the menu-button. Use this to add an accessible label to the button when no text is provided in the default slot.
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
        The label of the menu-button. Use this to add an accessible label to the button when no text is provided in the default slot.
        */
  @InputDecorator({ transform: booleanAttribute })
  compact!: boolean;
  /**
        Whether the menu button is selected
        */
  @InputDecorator({ transform: booleanAttribute })
  selected!: boolean;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the button is clicked.
    */
  ui5Click!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsMenuButton> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsMenuButton {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsMenuButtonComponent };
