import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/coachmark/coachmark.component';
import { GdsCoachmark } from '@sebgroup/green-core/components/coachmark/coachmark.component';
@ProxyInputs(['placement', 'label', 'gdsElementName'])
@ProxyOutputs([
  'gds-ui-state: ui5GdsUiState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-coachmark',
  template: '<ng-content></ng-content>',
  inputs: ['placement', 'label', 'gdsElementName'],
  outputs: ['ui5GdsUiState', 'ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsCoachmark',
})
class GdsCoachmarkComponent {
  /**
        The placement of the popover relative to the trigger.
Accepts any of the placements supported by Floating UI.
        */
  placement!: Placement;
  /**
        The accessible label of the coachmark.
        */
  label!: string;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     dispatched when the tooltip is closed
    */
  ui5GdsUiState!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsCoachmark> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsCoachmark {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsCoachmarkComponent };
