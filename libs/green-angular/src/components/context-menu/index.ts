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
import '@sebgroup/green-core/components/context-menu/context-menu.component';
import { GdsContextMenu } from '@sebgroup/green-core/components/context-menu/context-menu.component';
@ProxyInputs([
  'open',
  'buttonLabel',
  'showLabel',
  'label',
  'placement',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-menu-item-click: ui5GdsMenuItemClick',
  'gds-ui-state: ui5GdsUiState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-context-menu',
  template: '<ng-content></ng-content>',
  inputs: [
    'open',
    'buttonLabel',
    'showLabel',
    'label',
    'placement',
    'gdsElementName',
  ],
  outputs: [
    'ui5GdsMenuItemClick',
    'ui5GdsUiState',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsContextMenu',
})
class GdsContextMenuComponent {
  /**
        Whether the context menu popover is open.
        */
  @InputDecorator({ transform: booleanAttribute })
  open!: boolean;
  /**
        The label for the trigger button.
        */
  buttonLabel!: string;
  /**
        Whether to show the label on the trigger button.
        */
  @InputDecorator({ transform: booleanAttribute })
  showLabel!: boolean;
  /**
        The label for the popover and menu. Should describe the context of the menu.
        */
  label!: string;
  /**
        The placement of the popover relative to the trigger.
        */
  placement!: Placement;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when a menu item is clicked.
    */
  ui5GdsMenuItemClick!: EventEmitter<any>;
  /**
     Fired when the menu is opened or closed.
    */
  ui5GdsUiState!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsContextMenu> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsContextMenu {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsContextMenuComponent };
