# Green Web Components to Angular - Setup Guide

This guide walks you through generating Angular wrappers for Green Design System web components.

## Overview

The setup consists of two main libraries:
1. **`green-schema-parser`** - Parses the Green `custom-elements.json` file
2. **`green-angular`** - Contains the generated Angular component wrappers

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│ Green Web Components (Source)                               │
│ /Users/anupktarafder/PersonalProjects/green/                │
│   ├── libs/core/custom-elements.json                        │
│   └── dist/libs/core/src/components/                        │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ green-schema-parser                                          │
│ Reads custom-elements.json and converts to ComponentData[]  │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ @ui5/webcomponents-ngx-generator                            │
│ Uses ComponentData[] to generate Angular components         │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ green-angular                                                │
│ Output: Angular components with @Input, @Output, etc.       │
└─────────────────────────────────────────────────────────────┘
```

## Step-by-Step Instructions

### Step 1: Install Dependencies

First, make sure all dependencies are installed:

```bash
yarn install
```

### Step 2: Build the Schema Parser

Build the `green-schema-parser` library:

```bash
nx build green-schema-parser
```

This compiles the TypeScript parser that reads the Green `custom-elements.json` file.

### Step 3: Verify the Configuration

The configuration file `libs/green-angular/wrapper.conf.ts` defines how to generate Angular components. It should point to:

- **Source**: `/Users/anupktarafder/PersonalProjects/green/libs/core/custom-elements.json`
- **Base Path**: `/Users/anupktarafder/PersonalProjects/green/dist/libs/core/src`

If your Green project is in a different location, update these paths in `wrapper.conf.ts`.

### Step 4: Generate Angular Components

Run the sync command to generate Angular wrappers:

```bash
nx run green-angular:sync
```

This will:
1. Parse the `custom-elements.json` file using `green-schema-parser`
2. Extract component metadata (properties, events, methods, slots)
3. Generate Angular components with:
   - `@Input()` decorators for properties
   - `@Output()` decorators with `EventEmitter` for events
   - `ViewChild` references to access the native web component
   - `ControlValueAccessor` implementation for form controls
   - TypeScript types for all properties and events

Generated files will be in:
- `libs/green-angular/src/lib/components/` - Individual component wrappers
- `libs/green-angular/src/lib/green-webcomponents.module.ts` - Angular module
- `libs/green-angular/src/index.ts` - Public API

### Step 5: Build the Angular Library

Build the `green-angular` library:

```bash
nx build green-angular
```

The build output will be in `dist/libs/green-angular/`.

### Step 6: Test the Generated Components (Optional)

Run the tests:

```bash
nx test green-angular
```

### Step 7: Use the Components in Your Angular App

#### Option A: Import the Module

```typescript
// app.module.ts
import { GreenWebComponentsModule } from '@green/angular';

@NgModule({
  imports: [
    BrowserModule,
    GreenWebComponentsModule
  ],
  // ...
})
export class AppModule {}
```

#### Option B: Use Standalone Components

```typescript
// my-component.ts
import { Component } from '@angular/core';
import { GdsAlert, GdsButton } from '@green/angular';

@Component({
  standalone: true,
  selector: 'app-my-component',
  imports: [GdsAlert, GdsButton],
  template: `
    <gds-alert variant="information">
      <strong>Welcome!</strong> This is a Green Design System alert.
    </gds-alert>

    <gds-button (click)="handleClick()">
      Click Me
    </gds-button>
  `
})
export class MyComponent {
  handleClick() {
    console.log('Button clicked!');
  }
}
```

#### With Angular Forms

```typescript
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { GdsInput } from '@green/angular';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, GdsInput],
  template: `
    <gds-input
      [formControl]="myControl"
      placeholder="Enter your name">
    </gds-input>

    <p>Value: {{ myControl.value }}</p>
  `
})
export class MyFormComponent {
  myControl = new FormControl('');
}
```

## Generated Component Structure

Each Green web component is wrapped in an Angular component. For example, `gds-alert` becomes:

```typescript
@Component({
  selector: 'gds-alert',
  template: '<ng-content></ng-content>',
  standalone: true
})
export class GdsAlert implements OnInit, OnDestroy {
  @Input() variant: 'information' | 'notice' | 'positive' | 'warning' | 'negative' = 'information';
  @Input() label: string = '';
  @Input() role: 'alert' | 'status' = 'alert';
  @Input() dismissible: boolean = false;
  @Input() timeout: number = 0;
  @Input() buttonLabel: string = '';

  @Output() gdsClose = new EventEmitter<void>();
  @Output() gdsAction = new EventEmitter<void>();

  @ViewChild('element', { static: true }) elementRef!: ElementRef;

  // ... implementation
}
```

## Troubleshooting

### Issue: Cannot find module '@green/schema-parser'

**Solution**: Make sure you've built the schema parser first:
```bash
nx build green-schema-parser
```

### Issue: Sync command fails with "Cannot read property 'modules' of undefined"

**Solution**: Verify the path to `custom-elements.json` in `wrapper.conf.ts` is correct.

### Issue: Generated components have 'any' types

**Solution**: The schema parser might not be extracting types correctly. Check the `custom-elements.json` structure and ensure type information is present.

### Issue: Build fails with TypeScript errors

**Solution**: Ensure all paths in `tsconfig.base.json` are correct:
```json
{
  "paths": {
    "@green/angular": ["libs/green-angular/src/index.ts"],
    "@green/schema-parser": ["libs/green-schema-parser/src/index.ts"]
  }
}
```

## Updating Components

When the Green web components are updated:

1. Rebuild the Green components to regenerate `custom-elements.json`
2. Run the sync command: `nx run green-angular:sync`
3. Rebuild the library: `nx build green-angular`

## Advanced Configuration

### Customizing Component Generation

Edit `libs/green-angular/wrapper.conf.ts` to customize:

- Component prefix (default: `gds`)
- Output path
- Whether to generate ControlValueAccessor
- Whether to use standalone components
- Custom imports

Example:

```typescript
const componentFiles = ui5componentsWrapper(components, {
  createDirectiveFor: (component: ComponentData) => {
    return new ComponentFile(component, {
      imports: [/* custom imports */],
      outputPath: `${baseDir}/custom-path`,
      generateCVA: true,
      standalone: true,
      prefix: 'custom-prefix'
    });
  }
});
```

### Adding Multiple Sources

To parse multiple `custom-elements.json` files:

```typescript
return greenSchemaParser({
  sources: [
    {
      customElementsJsonPath: '/path/to/core/custom-elements.json',
      srcBasePath: '/path/to/core/src'
    },
    {
      customElementsJsonPath: '/path/to/extended/custom-elements.json',
      srcBasePath: '/path/to/extended/src'
    }
  ]
});
```

## What Gets Generated

For each web component in `custom-elements.json`, the generator creates:

1. **Angular Component Class**
   - Implements `OnInit`, `OnDestroy`
   - Properties mapped to `@Input()` decorators
   - Events mapped to `@Output()` decorators
   - Public methods exposed
   - ViewChild reference to native element

2. **TypeScript Types**
   - Full type safety for all properties
   - Event payload types
   - Enum types for restricted values

3. **Forms Integration** (if applicable)
   - `ControlValueAccessor` implementation
   - `writeValue()`, `registerOnChange()`, `registerOnTouched()`
   - `NG_VALUE_ACCESSOR` provider

4. **Module File**
   - Exports all components
   - Can be imported in Angular apps

5. **Index File**
   - Public API exports
   - Tree-shakeable

## Files Created

### Schema Parser Library
```
libs/green-schema-parser/
├── src/
│   ├── index.ts
│   └── lib/
│       ├── parser-configuration.ts
│       └── green-schema-parser.ts
├── project.json
├── package.json
├── tsconfig.json
├── tsconfig.lib.json
└── .eslintrc.json
```

### Angular Library
```
libs/green-angular/
├── src/
│   ├── index.ts
│   └── lib/
│       ├── components/        (generated)
│       └── green-webcomponents.module.ts (generated)
├── wrapper.conf.ts
├── project.json
├── package.json
├── ng-package.json
├── tsconfig.json
├── tsconfig.lib.json
├── tsconfig.lib.prod.json
├── tsconfig.spec.json
├── jest.config.ts
├── .eslintrc.json
└── README.md
```

## Next Steps

1. Generate the components: `nx run green-angular:sync`
2. Build the library: `nx build green-angular`
3. Create a demo app to test the components
4. Publish to npm (if needed)
5. Document component usage
6. Set up Storybook for component showcase

## Resources

- [Angular Component Documentation](https://angular.io/guide/component-overview)
- [Angular Forms Guide](https://angular.io/guide/forms-overview)
- [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest)
- [Nx Documentation](https://nx.dev)

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the generated code in `libs/green-angular/src/lib/components/`
3. Examine the parser output by adding console.log statements in `wrapper.conf.ts`
4. Compare with the working UI5 implementation in `libs/ui5-angular/`
