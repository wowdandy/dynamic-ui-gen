/**
 * Metadata type definitions for dynamic screen generation
 */

export type LayoutType =
  | 'single-column'
  | 'two-column'
  | 'three-column'
  | 'header-content-footer'
  | 'dashboard'
  | 'modal'
  | 'wizard'
  | 'tab'
  | 'split-panel';

export type ComponentType =
  // Layout components
  | 'Header'
  | 'Footer'
  | 'Sidebar'
  // Common components
  | 'FormGroup'
  | 'DataTable'
  | 'Card'
  | 'TreeMenu'
  | 'Breadcrumb'
  // Form elements
  | 'Input'
  | 'Select'
  | 'DatePicker'
  | 'Button'
  | 'Checkbox'
  | 'Radio'
  | 'TextArea'
  // Others
  | 'Text'
  | 'Image'
  | 'Chart'
  | 'Accordion'
  | 'Tabs'
  | 'Modal';

export type ComponentZone =
  | 'header'
  | 'footer'
  | 'left'
  | 'right'
  | 'center'
  | 'content'
  | 'sidebar'
  | 'top'
  | 'bottom';

export interface DataSource {
  endpoint: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  params?: Record<string, any>;
  headers?: Record<string, string>;
}

export interface ComponentConfig {
  id: string;
  type: ComponentType;
  zone: ComponentZone;
  width?: string;
  height?: string;
  dataSource?: string | DataSource;
  props?: Record<string, any>;
  children?: ComponentConfig[];
  visible?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export interface ScreenMetadata {
  screen_id: string;
  layout: LayoutType;
  components: ComponentConfig[];
  styles?: Record<string, any>;
  settings?: {
    title?: string;
    description?: string;
    showBreadcrumb?: boolean;
    showHeader?: boolean;
    showFooter?: boolean;
    [key: string]: any;
  };
}

export interface Screen {
  id: number;
  tenant_id: number;
  screen_name: string;
  screen_id: string;
  layout_type: LayoutType;
  metadata: ScreenMetadata;
  description?: string;
  version: number;
  created_at: string;
  updated_at?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}