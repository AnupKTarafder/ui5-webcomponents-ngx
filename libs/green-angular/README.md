# @green/angular

Angular wrappers for Green Design System Web Components.

## Overview

This library provides Angular components that wrap the Green Design System web components, making them easy to use in Angular applications with full TypeScript support, Angular forms integration, and change detection.

## Installation

```bash
npm install @green/angular
```

## Usage

### Import the Module

```typescript
import { GreenWebComponentsModule } from '@green/angular';

@NgModule({
  imports: [GreenWebComponentsModule],
  // ...
})
export class AppModule {}
```

### Or Use Standalone Components

```typescript
import { GdsAlert } from '@green/angular';

@Component({
  standalone: true,
  imports: [GdsAlert],
  template: `
    <gds-alert variant="information">
      <strong>Information</strong> This is an alert message.
    </gds-alert>
  `
})
export class MyComponent {}
```

### With Angular Forms

The components support Angular forms (both template-driven and reactive):

```typescript
import { FormControl } from '@angular/forms';
import { GdsInput } from '@green/angular';

@Component({
  standalone: true,
  imports: [GdsInput, ReactiveFormsModule],
  template: `
    <gds-input [formControl]="myControl" placeholder="Enter value"></gds-input>
  `
})
export class MyFormComponent {
  myControl = new FormControl('');
}
```

## Features

- ✅ Full TypeScript support with types for all component properties
- ✅ Angular forms integration with ControlValueAccessor
- ✅ Proper change detection integration
- ✅ Event handling with Angular's EventEmitter
- ✅ Standalone component support
- ✅ AOT compilation compatible

## Generated Files

This library is generated from the Green Design System's `custom-elements.json` manifest. To regenerate the components:

```bash
nx run green-angular:sync
```

## Building

```bash
nx build green-angular
```

## Testing

```bash
nx test green-angular
```

## License

See the main project LICENSE file.
