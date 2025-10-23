import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/formatted-text/date/formatted-date.component';
import { GdsFormattedDate } from '@sebgroup/green-core/components/formatted-text/date/formatted-date.component';
@ProxyInputs(['format', 'locale', 'tag', 'level', 'gdsElementName'])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-formatted-date',
  template: '<ng-content></ng-content>',
  inputs: ['format', 'locale', 'tag', 'level', 'gdsElementName'],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsFormattedDate',
})
class GdsFormattedDateComponent {
  /**
        Specifies the date format.
        */
  format!: DateTimeFormat;
  /**
        The locale used for date formatting.
        */
  locale!: string | undefined;
  /**
        Controls the tag of the text.
Supports all valid HTML tags like h1, h2, h3, h4, h5, h6, p, span, etc.
        */
  tag!: string;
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

  private elementRef: ElementRef<GdsFormattedDate> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsFormattedDate {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsFormattedDateComponent };
