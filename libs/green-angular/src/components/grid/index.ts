import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/grid/grid.component';
import { GdsGrid } from '@sebgroup/green-core/components/grid/grid.component';
@ProxyInputs(['level', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-grid',
  template: '<ng-content></ng-content>',
  inputs: ['level', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsGrid',
})
class GdsGridComponent {
  /**
        The level of the container is used to resolve the color tokens from the corresponding level.
Check the [Color System documentation page](./?path=/docs/style-colors--docs) for more information.

Default for `gds-div` is level 2.
        */
  level!: GdsColorLevel;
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

  private elementRef: ElementRef<GdsGrid> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsGrid {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsGridComponent };
