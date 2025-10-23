import { ComponentData, ImportData, InputType, MethodType, OutputType } from "@ui5/webcomponents-transformer";
import { GreenParserConfiguration } from "./parser-configuration";
import { readFileSync } from "fs";
import { camelCase } from "lodash";

interface CustomElementsJson {
  schemaVersion: string;
  modules: Module[];
}

interface Module {
  kind: string;
  path: string;
  declarations?: Declaration[];
  exports?: Export[];
}

interface Declaration {
  kind: string;
  name: string;
  tagName?: string;
  customElement?: boolean;
  description?: string;
  members?: Member[];
  events?: Event[];
  attributes?: Attribute[];
  slots?: Slot[];
  superclass?: Reference;
}

interface Member {
  kind: 'field' | 'method';
  name: string;
  type?: TypeInfo;
  description?: string;
  privacy?: 'public' | 'private' | 'protected';
  static?: boolean;
  readonly?: boolean;
  default?: string;
  parameters?: Parameter[];
  return?: { type?: TypeInfo };
}

interface Parameter {
  name: string;
  type?: TypeInfo;
  optional?: boolean;
  default?: string;
}

interface TypeInfo {
  text: string;
  references?: Reference[];
}

interface Event {
  name: string;
  type?: TypeInfo;
  description?: string;
}

interface Attribute {
  name: string;
  type?: TypeInfo;
  description?: string;
  default?: string;
  fieldName?: string;
}

interface Slot {
  name: string;
  description?: string;
}

interface Export {
  kind: string;
  name: string;
  declaration: {
    name: string;
    module?: string;
  };
}

interface Reference {
  name: string;
  module?: string;
  package?: string;
}

const typesMap: Record<string, string> = {
  integer: 'number',
  float: 'number',
  double: 'number',
  boolean: 'boolean',
  string: 'string',
  number: 'number',
  array: 'Array<any>',
  htmlelement: 'HTMLElement',
  element: 'Element',
  node: 'Node',
  '*': 'any',
  'undefined': 'any',
};

function normalizeType(typeText: string | undefined): string {
  if (!typeText) {
    return 'any';
  }

  const lowerType = typeText.toLowerCase();
  if (typesMap[lowerType]) {
    return typesMap[lowerType];
  }

  return typeText;
}

function getPropertyType(type: TypeInfo | undefined): string {
  if (!type || !type.text) {
    return 'any';
  }

  return normalizeType(type.text);
}

/**
 * Merges a custom element declaration with its parent classes
 */
function mergeWithParents(
  declaration: Declaration,
  allDeclarations: Map<string, Declaration>
): Declaration {
  const merged: Declaration = {
    ...declaration,
    members: [...(declaration.members || [])],
    events: [...(declaration.events || [])],
    attributes: [...(declaration.attributes || [])],
    slots: [...(declaration.slots || [])]
  };

  let current = declaration;
  while (current.superclass) {
    const parent = allDeclarations.get(current.superclass.name);
    if (!parent) {
      break;
    }

    // Merge members, events, attributes, slots from parent
    // Child declarations override parent declarations
    const existingMemberNames = new Set(merged.members?.map(m => m.name));
    const existingEventNames = new Set(merged.events?.map(e => e.name));
    const existingAttributeNames = new Set(merged.attributes?.map(a => a.name));
    const existingSlotNames = new Set(merged.slots?.map(s => s.name));

    parent.members?.forEach(m => {
      if (!existingMemberNames.has(m.name)) {
        merged.members?.push(m);
      }
    });

    parent.events?.forEach(e => {
      if (!existingEventNames.has(e.name)) {
        merged.events?.push(e);
      }
    });

    parent.attributes?.forEach(a => {
      if (!existingAttributeNames.has(a.name)) {
        merged.attributes?.push(a);
      }
    });

    parent.slots?.forEach(s => {
      if (!existingSlotNames.has(s.name)) {
        merged.slots?.push(s);
      }
    });

    current = parent;
  }

  return merged;
}

/**
 * Populates inputs from attributes and public fields
 */
function populateInputs(declaration: Declaration, component: ComponentData): void {
  const processedFields = new Set<string>();

  // Process attributes first (these are the actual component properties)
  for (const attr of declaration.attributes || []) {
    const fieldName = attr.fieldName || attr.name;

    // Find the corresponding field in members to get full type information
    const field = declaration.members?.find(
      m => m.kind === 'field' && m.name === fieldName
    );

    const input: InputType = {
      name: fieldName,
      publicName: camelCase(fieldName),
      description: attr.description || field?.description || '',
      defaultValue: attr.default || field?.default || '',
      isArray: (field?.type?.text || attr.type?.text || '').endsWith('[]'),
      type: getPropertyType(field?.type || attr.type),
    };

    component.inputs.push(input);
    processedFields.add(fieldName);
  }

  // Process any remaining public fields that weren't covered by attributes
  for (const member of declaration.members || []) {
    if (
      member.kind === 'field' &&
      !member.static &&
      member.privacy === 'public' &&
      !member.readonly &&
      !processedFields.has(member.name)
    ) {
      const input: InputType = {
        name: member.name,
        publicName: camelCase(member.name),
        description: member.description || '',
        defaultValue: member.default || '',
        isArray: (member.type?.text || '').endsWith('[]'),
        type: getPropertyType(member.type),
      };

      component.inputs.push(input);
    }
  }
}

/**
 * Populates outputs from events
 */
function populateOutputs(declaration: Declaration, component: ComponentData): void {
  for (const event of declaration.events || []) {
    // Skip events without a name
    if (!event.name) {
      continue;
    }

    let type = getPropertyType(event.type);

    // Extract generic type from CustomEvent<T>
    type = type.replace(/CustomEvent<(.*)>/, '$1');
    if (type === 'CustomEvent' || type === 'Event') {
      type = 'void';
    }

    const output: OutputType = {
      name: event.name,
      publicName: camelCase(event.name),
      description: event.description || '',
      type,
      placeholderValues: {}
    };

    component.outputs.push(output);
  }
}

/**
 * Populates public methods
 */
function populateMethods(declaration: Declaration, component: ComponentData): void {
  for (const member of declaration.members || []) {
    if (
      member.kind === 'method' &&
      !member.static &&
      member.privacy === 'public'
    ) {
      const method: MethodType = {
        name: member.name,
        description: member.description || '',
      };

      component.methods.push(method);
    }
  }
}

/**
 * Populates slots
 */
function populateSlots(declaration: Declaration, component: ComponentData): void {
  for (const slot of declaration.slots || []) {
    component.slots.push({
      name: slot.name || 'default',
      description: slot.description || '',
      isArray: false,
      type: declaration.kind === 'class' ? 'HTMLElement' : 'string',
      supportedElements: [component]
    });
  }
}

/**
 * Parses the Green custom-elements.json file and returns component data
 */
export async function greenSchemaParser(options: GreenParserConfiguration): Promise<ComponentData[]> {
  const components: ComponentData[] = [];

  for (const source of options.sources) {
    let customElementsJsonPath: string;
    let srcBasePath: string;

    if (typeof source === 'string') {
      customElementsJsonPath = source;
      // Extract base path from the json path (remove custom-elements.json)
      srcBasePath = customElementsJsonPath.replace(/\/custom-elements\.json$/, '');
    } else {
      customElementsJsonPath = source.customElementsJsonPath;
      srcBasePath = source.srcBasePath;
    }

    const customElementsJson: CustomElementsJson = JSON.parse(
      readFileSync(customElementsJsonPath, "utf-8")
    );

    // Build a map of all declarations for inheritance resolution
    const allDeclarations = new Map<string, Declaration>();
    for (const module of customElementsJson.modules) {
      for (const declaration of module.declarations || []) {
        allDeclarations.set(declaration.name, declaration);
      }
    }

    // Process modules and find custom elements
    for (const module of customElementsJson.modules) {
      for (const declaration of module.declarations || []) {
        if (declaration.customElement && declaration.tagName) {
          // Merge with parent declarations
          const fullDeclaration = mergeWithParents(declaration, allDeclarations);

          // Extract the component path relative to the package
          // module.path is like: src/components/alert/alert.component.ts
          const componentPath = module.path.replace(/^src\//, '').replace(/\.ts$/, '');

          const component: ComponentData = {
            baseName: declaration.name,
            selector: declaration.tagName,
            description: declaration.description || '',
            path: `@sebgroup/green-core/${componentPath}`,
            imports: [{
              specifiers: [{
                local: declaration.name,
                imported: declaration.name
              }],
              path: `@sebgroup/green-core/${componentPath}`
            }],
            inputs: [],
            outputs: [],
            methods: [],
            slots: [],
            formData: [],
            implements: [],
            dependencies: []
          };

          populateInputs(fullDeclaration, component);
          populateOutputs(fullDeclaration, component);
          populateMethods(fullDeclaration, component);
          populateSlots(fullDeclaration, component);

          components.push(component);
        }
      }
    }
  }

  return components;
}
