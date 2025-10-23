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
import '@sebgroup/green-core/components/icon/icons/zoom-out.component';
import { IconZoomOut } from '@sebgroup/green-core/components/icon/icons/zoom-out.component';
@ProxyInputs(['solid', 'stroke', 'level', 'label', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-icon-zoom-out',
  template: '<ng-content></ng-content>',
  inputs: ['solid', 'stroke', 'level', 'label', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsIconZoomOut',
})
class IconZoomOutComponent {
  /**
        When set to true, the solid version of the icon is displayed.
When set to false or not provided, the regular version of the icon is displayed.
        */
  @InputDecorator({ transform: booleanAttribute })
  solid!: boolean;
  /**
        When set to true, you can apply custom stroke width to the icon.
        */
  stroke!: number | undefined;
  /**
        The level of the icon is used to resolve the color tokens from the corresponding level.
Check the [Color System documentation page](./?path=/docs/style-colors--docs) for more information.

Default for `gds-icon-*` is level 2.
        */
  level!: GdsColorLevel;
  /**
        This property allow you to set the accessible label of the icon.
If not provided, the icon will be presentational.
        */
  label!: string;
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

  private elementRef: ElementRef<IconZoomOut> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): IconZoomOut {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { IconZoomOutComponent };
