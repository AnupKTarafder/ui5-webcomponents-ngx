import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/link/link.component';
import { GdsLink } from '@sebgroup/green-core/components/link/link.component';
@ProxyInputs(['href', 'target', 'rel', 'label', 'download', 'gdsElementName'])
@ProxyOutputs([
  'click: ui5Click',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-link',
  template: '<ng-content></ng-content>',
  inputs: ['href', 'target', 'rel', 'label', 'download', 'gdsElementName'],
  outputs: ['ui5Click', 'ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsLink',
})
class GdsLinkComponent {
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
        Provides an accessible name for the link that will be read by screen readers.
Use this when:
- The link contains only an icon
- The visual text needs a different description for screen readers
- Additional context is needed for accessibility
        */
  label!: string;
  /**
        Causes the browser to treat the linked URL as a download. Can be used with or without a filename value. Only used when href is present.
        */
  download!: string | undefined;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the link is clicked.
    */
  ui5Click!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsLink> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsLink {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsLinkComponent };
