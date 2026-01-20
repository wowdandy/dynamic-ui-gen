import {
  ScreenMetadata,
  ComponentConfig,
  LayoutType,
} from '@/types/metadata';

/**
 * Metadata Parser
 * Parses and validates screen metadata
 */
export class MetadataParser {
  /**
   * Parse screen metadata
   */
  static parse(metadata: any): ScreenMetadata {
    // Validate required fields
    if (!metadata.screen_id) {
      throw new Error('screen_id is required');
    }
    if (!metadata.layout) {
      throw new Error('layout is required');
    }
    if (!metadata.components || !Array.isArray(metadata.components)) {
      throw new Error('components must be an array');
    }

    return {
      screen_id: metadata.screen_id,
      layout: metadata.layout as LayoutType,
      components: metadata.components.map((c: any) =>
        this.parseComponent(c)
      ),
      styles: metadata.styles || {},
      settings: metadata.settings || {},
    };
  }

  /**
   * Parse a single component
   */
  private static parseComponent(component: any): ComponentConfig {
    if (!component.id) {
      throw new Error('Component id is required');
    }
    if (!component.type) {
      throw new Error('Component type is required');
    }
    if (!component.zone) {
      throw new Error('Component zone is required');
    }

    return {
      id: component.id,
      type: component.type,
      zone: component.zone,
      width: component.width,
      height: component.height,
      dataSource: component.dataSource,
      props: component.props || {},
      children: component.children
        ? component.children.map((c: any) => this.parseComponent(c))
        : undefined,
      visible: component.visible !== false,
      disabled: component.disabled || false,
      className: component.className,
      style: component.style,
    };
  }

  /**
   * Validate metadata structure
   */
  static validate(metadata: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    try {
      this.parse(metadata);
    } catch (error: any) {
      errors.push(error.message);
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Get components by zone
   */
  static getComponentsByZone(
    components: ComponentConfig[],
    zone: string
  ): ComponentConfig[] {
    return components.filter(c => c.zone === zone);
  }

  /**
   * Find component by ID
   */
  static findComponentById(
    components: ComponentConfig[],
    id: string
  ): ComponentConfig | undefined {
    for (const component of components) {
      if (component.id === id) {
        return component;
      }
      if (component.children) {
        const found = this.findComponentById(component.children, id);
        if (found) return found;
      }
    }
    return undefined;
  }
}