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
import '@sebgroup/green-core/components/dialog/dialog.component';
import { GdsDialog } from '@sebgroup/green-core/components/dialog/dialog.component';
@ProxyInputs([
  'open',
  'heading',
  'variant',
  'placement',
  'scrollable',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-ui-state: ui5GdsUiState',
  'gds-close: ui5GdsClose',
  'gds-show: ui5GdsShow',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-dialog',
  template: '<ng-content></ng-content>',
  inputs: [
    'open',
    'heading',
    'variant',
    'placement',
    'scrollable',
    'gdsElementName',
  ],
  outputs: [
    'ui5GdsUiState',
    'ui5GdsClose',
    'ui5GdsShow',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsDialog',
})
class GdsDialogComponent {
  /**
        Whether the dialog is open. The state of the dialog can be controlled either
by setting this property or by calling the `show()` and `close()` methods.
        */
  @InputDecorator({ transform: booleanAttribute })
  open!: boolean;
  /**
        The dialog's heading.
        */
  heading!: string | undefined;
  /**
        The dialog's variant.
        */
  variant!: 'default' | 'slide-out';
  /**
        The dialog's placement.
        */
  placement!: 'initial' | 'top' | 'bottom' | 'left' | 'right';
  /**
        Whether the inner content of the dialog should have scrollable overflow. Scroll will appear if
the content exceeds the dialog's height, which can be controlled using the `height` property.

This property have no effect if the `dialog` slot is used. In that case, you need to add overflow
styles to the content inside the `dialog` slot.
        */
  @InputDecorator({ transform: booleanAttribute })
  scrollable!: boolean;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the dialog is opened or closed. Can be cancelled to prevent the dialog from closing.
    */
  ui5GdsUiState!: EventEmitter<any>;
  /**
     Fired when the dialog is closed
    */
  ui5GdsClose!: EventEmitter<any>;
  /**
     Fired when the dialog is opened
    */
  ui5GdsShow!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsDialog> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsDialog {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsDialogComponent };
