import { ComponentData } from "@ui5/webcomponents-transformer";
import { greenSchemaParser } from "@green/schema-parser";
import {
  AngularGeneratedFile,
  ui5componentsWrapper
} from "@ui5/webcomponents-ngx-generator";
import { kebabCase } from "lodash";
import { join } from "path";
import { Ui5NxTransformerConfig } from "@ui5/webcomponents-nx";

/**
 * Configuration for Green Web Components Angular wrappers
 */
const greenWrapperConfig: Ui5NxTransformerConfig<ComponentData> = {
  gatherer: () => greenSchemaParser({
    sources: [{
      customElementsJsonPath: '/Users/anupktarafder/PersonalProjects/green/libs/core/custom-elements.json',
      srcBasePath: '/Users/anupktarafder/PersonalProjects/green/dist/libs/core/src'
    }]
  }),
  transformers: [
    (components: ComponentData[]) => {
      const filesMap = ui5componentsWrapper(components, {
        modules: [{
          fileName: 'green-webcomponents.module.ts',
          included: (file) => true
        }],
        exportFileNameFactory: (path) => {
          // Extract component name from path and create a kebab-case directory structure
          // Example: /path/to/src/components/alert/alert.component.ts -> components/alert/index.ts
          const match = path.match(/components\/([^\/]+)\//);
          if (match) {
            return join('components', kebabCase(match[1]), 'index.ts');
          }
          return 'index.ts';
        },
        apfPathFactory: (path) => {
          // Create the package path for Angular Package Format
          if (path.endsWith('.ts')) {
            const pathSegments = path.split('/').slice(0, -1);
            return join('@green', 'angular', ...pathSegments);
          }
          return '@green/angular';
        }
      }).reduce((acc, file) => {
        acc[file.path] = file;
        return acc;
      }, {});

      const indexFile = filesMap['index.ts'] as AngularGeneratedFile;
      if (!indexFile) {
        throw new Error('No index file found');
      }

      // Export everything from the module
      indexFile.addExport('*', '@green/angular/green-webcomponents.module');

      return Object.values(filesMap);
    }
  ]
};

export default greenWrapperConfig;
