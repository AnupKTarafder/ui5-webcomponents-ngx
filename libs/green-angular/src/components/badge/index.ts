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
import '@sebgroup/green-core/components/badge/badge.component';
import { GdsBadge } from '@sebgroup/green-core/components/badge/badge.component';
@ProxyInputs(['variant', 'size', 'notification', 'rounded', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-badge',
  template: '<ng-content></ng-content>',
  inputs: ['variant', 'size', 'notification', 'rounded', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsBadge',
})
class GdsBadgeComponent {
  /**
        Controls the variant of the badge.
Supports all valid variants like information, notice, positive, warning, negative.
        */
  variant!:
    | 'information'
    | 'notice'
    | 'positive'
    | 'warning'
    | 'negative'
    | 'disabled';
  /**
        Defines the size of the badge.
The default value is `default`.
        */
  size!: 'default' | 'small';
  /**
        Indicates whether the badge is in notification mode.
When set to `true`, the badge will act as a notification badge with only two variants: `positive` or `negative`.
        */
  @InputDecorator({ transform: booleanAttribute })
  notification!: boolean;
  /**
        Indicates whether the badge is rounded.
        */
  @InputDecorator({ transform: booleanAttribute })
  rounded!: boolean;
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

  private elementRef: ElementRef<GdsBadge> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsBadge {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsBadgeComponent };
