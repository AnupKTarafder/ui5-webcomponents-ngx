import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/theme/theme.component';
import { GdsTheme } from '@sebgroup/green-core/components/theme/theme.component';
@ProxyInputs(['colorScheme', 'designVersion', 'gdsElementName'])
@ProxyOutputs([
  'gds-color-scheme-changed: ui5GdsColorSchemeChanged',
  'gds-design-version-changed: ui5GdsDesignVersionChanged',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-theme',
  template: '<ng-content></ng-content>',
  inputs: ['colorScheme', 'designVersion', 'gdsElementName'],
  outputs: [
    'ui5GdsColorSchemeChanged',
    'ui5GdsDesignVersionChanged',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsTheme',
})
class GdsThemeComponent {
  /**
        The theme mode. Can be `light`, `dark`, or `auto`.
        */
  colorScheme!: 'light' | 'dark' | 'auto';
  /**
        The design version to use. Can be `16` or `23`.
        */
  designVersion!: '2016' | '2023';
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the color scheme changes.
    */
  ui5GdsColorSchemeChanged!: EventEmitter<any>;
  /**
     Fired when the design version changes.
    */
  ui5GdsDesignVersionChanged!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsTheme> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsTheme {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsThemeComponent };
