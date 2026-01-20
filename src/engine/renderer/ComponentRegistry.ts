import React from 'react';
import { ComponentType } from '@/types/metadata';

// Layout components
import {
  SingleColumnLayout,
  TwoColumnLayout,
  ThreeColumnLayout,
  HeaderContentFooterLayout,
  DashboardLayout,
  ModalLayout,
  WizardLayout,
  TabLayout,
  SplitPanelLayout,
} from '@/components/layouts';

// Common components (will be implemented)
import { FormGroup } from '../../components/common/FormGroup';
import { DataTable } from '../../components/common/DataTable';
import { Card } from '../../components/common/Card';
import { TreeMenu } from '../../components/common/TreeMenu';
import { Breadcrumb } from '../../components/common/Breadcrumb';

/**
 * Component Registry
 * Maps component type strings to actual React components
 */
type ComponentMap = {
  [key in ComponentType]?: React.ComponentType<any>;
};

const componentMap: ComponentMap = {
  // Common components
  FormGroup: FormGroup,
  DataTable: DataTable,
  Card: Card,
  TreeMenu: TreeMenu,
  Breadcrumb: Breadcrumb,
  
  // Layout components are registered separately
  Header: undefined, // Will be simple header component
  Footer: undefined,
  Sidebar: undefined,
  
  // Form elements (will use basic HTML or UI library)
  Input: undefined,
  Select: undefined,
  DatePicker: undefined,
  Button: undefined,
  Checkbox: undefined,
  Radio: undefined,
  TextArea: undefined,
  
  // Others
  Text: undefined,
  Image: undefined,
  Chart: undefined,
  Accordion: undefined,
  Tabs: undefined,
  Modal: undefined,
};

export class ComponentRegistry {
  private static components: ComponentMap = componentMap;

  /**
   * Register a new component
   */
  static register(type: ComponentType, component: React.ComponentType<any>) {
    this.components[type] = component;
  }

  /**
   * Get a component by type
   */
  static get(type: ComponentType): React.ComponentType<any> | undefined {
    return this.components[type];
  }

  /**
   * Check if a component is registered
   */
  static has(type: ComponentType): boolean {
    return this.components[type] !== undefined;
  }

  /**
   * Get all registered components
   */
  static getAll(): ComponentMap {
    return { ...this.components };
  }

  /**
   * Unregister a component
   */
  static unregister(type: ComponentType) {
    delete this.components[type];
  }
}

// Layout Registry
export const LayoutRegistry = {
  'single-column': SingleColumnLayout,
  'two-column': TwoColumnLayout,
  'three-column': ThreeColumnLayout,
  'header-content-footer': HeaderContentFooterLayout,
  dashboard: DashboardLayout,
  modal: ModalLayout,
  wizard: WizardLayout,
  tab: TabLayout,
  'split-panel': SplitPanelLayout,
};