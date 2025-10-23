export type CustomElementsJsonPath = string | { customElementsJsonPath: string, srcBasePath: string };

/**
 * Configuration for the Green web components custom-elements.json parser
 */
export interface GreenParserConfiguration {
  /**
   * The list of paths to the custom-elements.json files
   */
  sources: CustomElementsJsonPath[];
}
