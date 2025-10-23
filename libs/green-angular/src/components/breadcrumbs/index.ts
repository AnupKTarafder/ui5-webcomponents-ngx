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
import '@sebgroup/green-core/components/breadcrumbs/breadcrumb/breadcrumb.component';
import { GdsBreadcrumb } from '@sebgroup/green-core/components/breadcrumbs/breadcrumb/breadcrumb.component';
@ProxyInputs(['href', 'target', 'rel', 'label', 'overflow', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-breadcrumb',
  template: '<ng-content></ng-content>',
  inputs: ['href', 'target', 'rel', 'label', 'overflow', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsBreadcrumb',
})
class GdsBreadcrumbComponent {
  /**
        The URL that the breadcrumb item points to.
        */
  href!: string;
  /**
        Where to display the linked breadcrumb URL. Only used when href is present.
        */
  target!: '_self' | '_blank' | '_parent' | '_top' | undefined;
  /**
        The relationship of the linked breadcrumb URL. Defaults to "noreferrer noopener" when target is "_blank".
        */
  rel!: string | undefined;
  /**
        Accessible label for the breadcrumb item. Use when visual text needs a different description.
        */
  label!: string;
  /**
        When true, the breadcrumb item will render as an overflow menu instead of a regular link.
        */
  @InputDecorator({ transform: booleanAttribute })
  overflow!: boolean;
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

  private elementRef: ElementRef<GdsBreadcrumb> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsBreadcrumb {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsBreadcrumbComponent };
