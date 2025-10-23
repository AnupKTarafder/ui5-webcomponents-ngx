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
import '@sebgroup/green-core/components/popover/popover.component';
import { GdsPopover } from '@sebgroup/green-core/components/popover/popover.component';
@ProxyInputs([
  'open',
  'popupRole',
  'label',
  'placement',
  'disableMobileStyles',
  'autofocus',
  'nonmodal',
  'backdrop',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-ui-state: ui5GdsUiState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-popover',
  template: '<ng-content></ng-content>',
  inputs: [
    'open',
    'popupRole',
    'label',
    'placement',
    'disableMobileStyles',
    'autofocus',
    'nonmodal',
    'backdrop',
    'gdsElementName',
  ],
  outputs: ['ui5GdsUiState', 'ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsPopover',
})
class GdsPopoverComponent {
  /**
        Whether the popover is open.
        */
  @InputDecorator({ transform: booleanAttribute })
  open!: boolean;
  /**
        This is used to indicate the semantic role of the popover. This will set the `aria-haspopup` attribute on the trigger element.
Read here for more information: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-haspopup
        */
  popupRole!: 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
  /**
        Optional trigger element for the popover.
        */
  label!: string | undefined;
  /**
        The placement of the popover relative to the trigger.
Accepts any of the placements supported by Floating UI.
        */
  placement!: Placement;
  /**
        Whether to use a modal dialog in mobile viewport.
        */
  @InputDecorator({ transform: booleanAttribute })
  disableMobileStyles!: boolean;
  /**
        Whether the popover should autofocus the first slotted child when opened.
        */
  @InputDecorator({ transform: booleanAttribute })
  autofocus!: boolean;
  /**
        Whether the popover is nonmodal. When true, the popover will not trap focus and other elements
on the page will still be interactable while the popover is open.
        */
  @InputDecorator({ transform: booleanAttribute })
  nonmodal!: boolean;
  /**
        When this is set to `true`, the `:backdrop` pseudo-element will be visible if the popover is
in modal mode. When not in modal mode (using the `nonmodal` attribute), this can instead be
set to a selector matching a `<gds-backdrop>` element, in wich case the popover will take
control of that backdrop.

Example:
```html
<gds-popover backdrop=".my-backdrop">
  <gds-button slot="trigger">Open</gds-button>
  <p>Popover content</p>
</gds-popover>
<gds-backdrop class="my-backdrop"></gds-backdrop>
```
        */
  backdrop!: string | undefined;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the popover is opened or closed. Can be cancelled to prevent the popover from opening or closing. The `detail` object contains the `open` boolean to indicate the result of the state change, and the `reason` string which can be one of `show`, `close`, or `cancel`.
    */
  ui5GdsUiState!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsPopover> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsPopover {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsPopoverComponent };
