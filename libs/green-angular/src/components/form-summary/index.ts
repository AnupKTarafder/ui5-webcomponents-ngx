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
import '@sebgroup/green-core/components/form-summary/summary.component';
import { GdsFormSummary } from '@sebgroup/green-core/components/form-summary/summary.component';
@ProxyInputs(['hideErrors', 'reactive', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-form-summary',
  template: '<ng-content></ng-content>',
  inputs: ['hideErrors', 'reactive', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsFormSummary',
})
class GdsFormSummaryComponent {
  /**
        Whether to hide the error messages under the labels.
        */
  @InputDecorator({ transform: booleanAttribute })
  hideErrors!: boolean;
  /**
        Whether to refresh the summary automatically as controls in the form change validation state.

Avoid this setting if the summary is located above the form controls, as it may cause the form
to jump around as the summary is updated.
        */
  @InputDecorator({ transform: booleanAttribute })
  reactive!: boolean;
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

  private elementRef: ElementRef<GdsFormSummary> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsFormSummary {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsFormSummaryComponent };
