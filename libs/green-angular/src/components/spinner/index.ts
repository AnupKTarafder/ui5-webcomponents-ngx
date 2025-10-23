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
import '@sebgroup/green-core/components/spinner/spinner.component';
import { GdsSpinner } from '@sebgroup/green-core/components/spinner/spinner.component';
@ProxyInputs([
  'label',
  'labelPosition',
  'showLabel',
  'cover',
  'fullscreen',
  'size',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-spinner-connected: ui5GdsSpinnerConnected',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-spinner',
  template: '<ng-content></ng-content>',
  inputs: [
    'label',
    'labelPosition',
    'showLabel',
    'cover',
    'fullscreen',
    'size',
    'gdsElementName',
  ],
  outputs: ['ui5GdsSpinnerConnected', 'ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsSpinner',
})
class GdsSpinnerComponent {
  /**
        The text to display as a label for the spinner
        */
  label!: string;
  /**
        
        */
  labelPosition!: 'top' | 'bottom' | 'left' | 'right';
  /**
        Whether to display the label text visually
If false, the label is still available for screen readers
        */
  @InputDecorator({ transform: booleanAttribute })
  showLabel!: boolean;
  /**
        When true, covers the parent container with a semi-transparent backdrop
Parent must have position: relative
        */
  @InputDecorator({ transform: booleanAttribute })
  cover!: boolean;
  /**
        When true, covers the entire viewport with a fixed position backdrop
        */
  @InputDecorator({ transform: booleanAttribute })
  fullscreen!: boolean;
  /**
        Size variant of the spinner
        */
  size!: 'sm' | 'md' | 'lg';
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     When the spinner is connected and visible
    */
  ui5GdsSpinnerConnected!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsSpinner> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsSpinner {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsSpinnerComponent };
