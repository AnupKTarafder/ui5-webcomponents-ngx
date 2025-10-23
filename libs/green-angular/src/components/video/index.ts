import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  inject,
} from '@angular/core';
import { ProxyInputs, ProxyOutputs } from '@green/angular/utils';
import '@sebgroup/green-core/components/video/video.component';
import { GdsVideo } from '@sebgroup/green-core/components/video/video.component';
@ProxyInputs([
  'src',
  'poster',
  'muted',
  'playsinline',
  'autoplay',
  'loop',
  'gdsElementName',
])
@ProxyOutputs([
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-video',
  template: '<ng-content></ng-content>',
  inputs: [
    'src',
    'poster',
    'muted',
    'playsinline',
    'autoplay',
    'loop',
    'gdsElementName',
  ],
  outputs: ['ui5GdsElementDisconnected', 'ui5Name'],
  exportAs: 'gdsVideo',
})
class GdsVideoComponent {
  /**
        
        */
  src!: string | undefined;
  /**
        
        */
  poster!: string | undefined;
  /**
        
        */
  muted!: boolean | undefined;
  /**
        
        */
  playsinline!: boolean | undefined;
  /**
        
        */
  autoplay!: boolean | undefined;
  /**
        
        */
  loop!: boolean | undefined;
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

  private elementRef: ElementRef<GdsVideo> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsVideo {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsVideoComponent };
