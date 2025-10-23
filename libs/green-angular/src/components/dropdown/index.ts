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
import '@sebgroup/green-core/components/dropdown/dropdown.component';
import { GdsDropdown } from '@sebgroup/green-core/components/dropdown/dropdown.component';
@ProxyInputs([
  'supportingText',
  'open',
  'searchable',
  'multiple',
  'clearable',
  'combobox',
  'compareWith',
  'searchFilter',
  'syncPopoverWidth',
  'maxHeight',
  'size',
  'hideLabel',
  'plain',
  'disableMobileStyles',
  'showExtendedSupportingText',
  'invalid',
  'required',
  'errorMessage',
  'invalid',
  'label',
  'value',
  'name',
  'disabled',
  'gdsElementName',
])
@ProxyOutputs([
  'change: ui5Change',
  'input: ui5Input',
  'gds-ui-state: ui5GdsUiState',
  'gds-filter-input: ui5GdsFilterInput',
  'gds-input-cleared: ui5GdsInputCleared',
  'gds-validity-state: ui5GdsValidityState',
  'gds-element-disconnected: ui5GdsElementDisconnected',
  'name: ui5Name',
])
@Component({
  standalone: true,
  selector: 'gds-dropdown',
  template: '<ng-content></ng-content>',
  inputs: [
    'supportingText',
    'open',
    'searchable',
    'multiple',
    'clearable',
    'combobox',
    'compareWith',
    'searchFilter',
    'syncPopoverWidth',
    'maxHeight',
    'size',
    'hideLabel',
    'plain',
    'disableMobileStyles',
    'showExtendedSupportingText',
    'invalid',
    'required',
    'errorMessage',
    'invalid',
    'label',
    'value',
    'name',
    'disabled',
    'gdsElementName',
  ],
  outputs: [
    'ui5Change',
    'ui5Input',
    'ui5GdsUiState',
    'ui5GdsFilterInput',
    'ui5GdsInputCleared',
    'ui5GdsValidityState',
    'ui5GdsElementDisconnected',
    'ui5Name',
  ],
  exportAs: 'gdsDropdown',
})
class GdsDropdownComponent {
  /**
        The supporting text displayed between the label and the field itself.
        */
  supportingText!: string;
  /**
        Sets the open state of the dropdown.
        */
  @InputDecorator({ transform: booleanAttribute })
  open!: boolean;
  /**
        Whether the dropdown should be searchable.
        */
  @InputDecorator({ transform: booleanAttribute })
  searchable!: boolean;
  /**
        Wheter the dropdown should support multiple selections.
When set to true, the dropdown will render a checkbox next to each option.
The value of the dropdown will be an array of the selected values.
        */
  @InputDecorator({ transform: booleanAttribute })
  multiple!: boolean;
  /**
        Whether the dropdown should be clearable.
        */
  @InputDecorator({ transform: booleanAttribute })
  clearable!: boolean;
  /**
        Whether the dropdown should be rendered as a combobox.
When set to true, the dropdown will render an input field instead of a button.
The value of the dropdown will be a string representing the selected value.
        */
  @InputDecorator({ transform: booleanAttribute })
  combobox!: boolean;
  /**
        Delegate function for comparing option values.
By default the option values are compared using strict equality.
If you want to compare objects by field values, you can provide
a custom compare function here. The function should return true
if the values are considered equal.

Example:
```ts
dropdown.compareWith = (a, b) => a.id === b.id
```
        */
  compareWith!: (a: unknown, b: unknown) => boolean;
  /**
        Delegate function for customizing the search filtering.
By default, the search filter will just check if the option label
contains the search string using [String.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes).

This property allows you to provide a custom filter function to use instead.

For example, to filter on value instead of label:
```ts
dropdown.searchFilter = (query, option) =>
   option.value.toLowerCase().includes(query.toLowerCase())
```
        */
  searchFilter!: (q: string, o: GdsOption) => boolean;
  /**
        Whether the popover should sync its width to the trigger button. When this is
set to `true`, the popover will always have the same width as the trigger button.

By default, line-breaks will be applied to the option content if it is wider than
the popover width. If you use this option, make sure to verify that your options
are still readable and apply appropriate custom layout or truncation if neccecary.
        */
  @InputDecorator({ transform: booleanAttribute })
  syncPopoverWidth!: boolean;
  /**
        Maximum height of the dropdown list.
        */
  maxHeight!: number;
  /**
        Size of the dropdown. Supports `medium` and `small`. There is no `large` size for dropdowns.
`medium` is the default size.
        */
  size!: 'medium' | 'small';
  /**
        Whether to hide the label.
        */
  @InputDecorator({ transform: booleanAttribute })
  hideLabel!: boolean;
  /**
        Hides the header and the footer, while still keeping the accessible label

Always set the `label` attribute, and if you need to hide it, add this attribute and keep `label` set.
        */
  @InputDecorator({ transform: booleanAttribute })
  plain!: boolean;
  /**
        Whether to disable the mobile styles.
        */
  @InputDecorator({ transform: booleanAttribute })
  disableMobileStyles!: boolean;
  /**
        Whether the supporting text should be displayed or not.
        */
  @InputDecorator({ transform: booleanAttribute })
  showExtendedSupportingText!: boolean;
  /**
        Validation state of the form control. Setting this to true triggers the invalid state of the control.
        */
  invalid!: any;
  /**
        The required attribute can be used to communicate to users of assistive technology that the control is required. Validation still needs to be done in a validator or equivalent.
        */
  @InputDecorator({ transform: booleanAttribute })
  required!: boolean;
  /**
        This can be used to manually control the error message that will be displayed
when the control is invalid.
        */
  errorMessage!: string;
  /**
        Validation state of the form control. Setting this to true triggers the invalid state of the control.
        */
  invalid!: any;
  /**
        The label of the form control.
        */
  label!: string;
  /**
        Get or set the value of the form control.
        */
  value!: any;
  /**
        
        */
  name!: string;
  /**
        If the input is Disabled
        */
  @InputDecorator({ transform: booleanAttribute })
  disabled!: boolean;
  /**
        The unscoped name of this element. This attribute is set automatically by the element and is inteded to be read-only.
        */
  gdsElementName!: string | undefined;

  /**
     Fired when the value of the dropdown is changed through user interaction (not when value prop is set programatically).
    */
  ui5Change!: EventEmitter<any>;
  /**
     Fired when the value of the dropdown is changed through user interaction.
    */
  ui5Input!: EventEmitter<any>;
  /**
     Fired when the dropdown is opened or closed by the user. Can be cancelled to prevent the dropdown from opening or closing.
    */
  ui5GdsUiState!: EventEmitter<any>;
  /**
     Fired when the user types in the search field. The event is cancellable, and the consumer is expected to handle filtering and updating the options list if the event is cancelled.
    */
  ui5GdsFilterInput!: EventEmitter<any>;
  /**
     Fired when the user clears the input using the clear button.
    */
  ui5GdsInputCleared!: EventEmitter<any>;
  /**
     Dispatched when the validity state of the form control is changed by a validator.
    */
  ui5GdsValidityState!: EventEmitter<any>;
  /**
     When the element is disconnected from the DOM
    */
  ui5GdsElementDisconnected!: EventEmitter<void>;
  /**
     
    */
  ui5Name!: EventEmitter<void>;

  private elementRef: ElementRef<GdsDropdown> = inject(ElementRef);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  get element(): GdsDropdown {
    return this.elementRef.nativeElement;
  }

  constructor() {
    this.cdr.detach();
  }
}
export { GdsDropdownComponent };
