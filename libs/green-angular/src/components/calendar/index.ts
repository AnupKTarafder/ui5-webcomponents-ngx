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
import '@sebgroup/green-core/components/calendar/calendar.component';
import { GdsCalendar } from '@sebgroup/green-core/components/calendar/calendar.component';
@ProxyInputs([
  'value',
  'min',
  'max',
  'focusedDate',
  'disabledWeekends',
  'disabledDates',
  'focusedMonth',
  'focusedYear',
  'size',
  'showWeekNumbers',
  'hideExtraneousDays',
  'hideDayNames',
  'label',
  'gdsElementName',
])
@ProxyOutputs([
  'change: ui5Change',
  'gds-date-focused: ui5GdsDateFocused',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-calendar',
  template: '<ng-content></ng-content>',
  inputs: [
    'value',
    'min',
    'max',
    'focusedDate',
    'disabledWeekends',
    'disabledDates',
    'focusedMonth',
    'focusedYear',
    'size',
    'showWeekNumbers',
    'hideExtraneousDays',
    'hideDayNames',
    'label',
    'gdsElementName',
  ],
  outputs: [
    'ui5Change',
    'ui5GdsDateFocused',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsCalendar',
})
class GdsCalendarComponent {
  /**
        The currently selected date.
        */
  value!: Date | undefined;
  /**
        The minimum date that can be selected.
        */
  min!: any;
  /**
        The maximum date that can be selected.
        */
  max!: any;
  /**
        The date that is currently focused.
        */
  focusedDate!: any;
  /**
        Whether to disable weekends or not.
        */
  @InputDecorator({ transform: booleanAttribute })
  disabledWeekends!: boolean;
  /**
        An array of dates that should be disabled in the calendar.
        */
  disabledDates!: Date[] | undefined;
  /**
        The month that is currently focused.
        */
  focusedMonth!: any;
  /**
        The year that is currently focused.
        */
  focusedYear!: any;
  /**
        Sets the size of the grid. Defaults to "large".
        */
  size!: 'small' | 'large';
  /**
        Whether to show week numbers or not.
        */
  @InputDecorator({ transform: booleanAttribute })
  showWeekNumbers!: boolean;
  /**
        Whether to hide extraneous days (that fall ouside of current month)
        */
  @InputDecorator({ transform: booleanAttribute })
  hideExtraneousDays!: boolean;
  /**
        Whether to hide the day names shown above the calendar.
        */
  @InputDecorator({ transform: booleanAttribute })
  hideDayNames!: boolean;
  /**
        The accessible label for the calendar.
        */
  label!: string | undefined;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when a date is selected.
    */
  ui5Change!: EventEmitter<any>;
  /**
     Fired when focus is changed. Can be cancelled using `event.preventDefault()`.
    */
  ui5GdsDateFocused!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsCalendar> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsCalendar {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsCalendarComponent };
