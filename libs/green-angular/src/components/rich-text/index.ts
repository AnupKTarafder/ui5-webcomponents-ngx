import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/rich-text/rich-text.component';
import { GdsRichText } from '@sebgroup/green-core/components/rich-text/rich-text.component';
@ProxyInputs(['captureMode', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-rich-text',
  template: '<ng-content></ng-content>',
  inputs: ['captureMode', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsRichText',
})
class GdsRichTextComponent {
  /**
        Capture mode for the content.

- `clone` (default): Clones the content to the shadowRoot.\
  This is the default and most compatible behaviour, since it leaves the original DOM untouched.
  the downside is that events added through `addEventListener` will not be retained in the cloned DOM.

- `move`: Moves the content to the inner shadowRoot.\
  This mode moves the full original sub-tree into the shadowRoot, leaving everything, including event
  listeners, intact.
  This mode is less compatible with some libraries that rely on the original DOM structure, for example React
        */
  captureMode!: 'clone' | 'move';
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsRichText> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsRichText {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsRichTextComponent };
