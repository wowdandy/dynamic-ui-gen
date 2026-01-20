import { ComponentConfig } from './metadata';

/**
 * Common props for all layout components
 */
export interface BaseLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Additional props for specific layouts
 */
export interface ModalLayoutProps extends BaseLayoutProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export interface WizardLayoutProps extends BaseLayoutProps {
  totalSteps?: number;
  currentStep?: number;
  onStepChange?: (step: number) => void;
}

export interface TabLayoutProps extends BaseLayoutProps {
  defaultTab?: number;
  onTabChange?: (index: number) => void;
}

export interface SplitPanelLayoutProps extends BaseLayoutProps {
  defaultLeftWidth?: number;
  minWidth?: number;
  maxWidth?: number;
}

/**
 * Layout configuration
 */
export interface LayoutConfig {
  type: string;
  props?: Record<string, any>;
}