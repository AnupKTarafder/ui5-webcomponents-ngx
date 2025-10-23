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
import '@sebgroup/green-core/components/segmented-control/segment/segment.component';
import { GdsSegment } from '@sebgroup/green-core/components/segmented-control/segment/segment.component';
@ProxyInputs(['selected', 'value', 'disabled', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-segment',
  template: '<ng-content></ng-content>',
  inputs: ['selected', 'value', 'disabled', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsSegment',
})
class GdsSegmentComponent {
  /**
        Whether the segment is selected
        */
  @InputDecorator({ transform: booleanAttribute })
  selected!: boolean;
  /**
        Value can be used to tie arbitrary data to the segment.
        */
  value!: ValueT | undefined;
  /**
        Whether the segment is disabled.
        */
  @InputDecorator({ transform: booleanAttribute })
  disabled!: boolean;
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

  private elementRef: ElementRef<GdsSegment> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsSegment {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsSegmentComponent };
