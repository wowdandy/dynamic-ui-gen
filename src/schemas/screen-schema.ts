import { ScreenMetadata } from '@/types/metadata';

/**
 * Sample screen metadata schemas for different layout types
 */

export const singleColumnSample: ScreenMetadata = {
  screen_id: 'sample-single-column',
  layout: 'single-column',
  components: [
    {
      id: 'header-1',
      type: 'Header',
      zone: 'header',
      props: {
        title: 'User Profile',
        showBreadcrumb: true,
      },
    },
    {
      id: 'form-1',
      type: 'FormGroup',
      zone: 'content',
      props: {
        fields: [
          { name: 'username', label: 'Username', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'bio', label: 'Bio', type: 'textarea' },
        ],
      },
    },
    {
      id: 'footer-1',
      type: 'Footer',
      zone: 'footer',
      props: {
        buttons: [
          { label: 'Cancel', variant: 'secondary', action: 'cancel' },
          { label: 'Save', variant: 'primary', action: 'submit' },
        ],
      },
    },
  ],
  settings: {
    title: 'User Profile',
    showBreadcrumb: true,
  },
};

export const twoColumnSample: ScreenMetadata = {
  screen_id: 'sample-two-column',
  layout: 'two-column',
  components: [
    {
      id: 'header-1',
      type: 'Header',
      zone: 'header',
      props: {
        title: 'Customer Management',
      },
    },
    {
      id: 'table-1',
      type: 'DataTable',
      zone: 'left',
      width: '40%',
      dataSource: '/api/customers',
      props: {
        columns: [
          { key: 'id', title: 'ID', width: '80px' },
          { key: 'name', title: 'Name', sortable: true },
          { key: 'email', title: 'Email', sortable: true },
        ],
        pagination: true,
        pageSize: 10,
        selectable: true,
      },
    },
    {
      id: 'card-1',
      type: 'Card',
      zone: 'right',
      width: '60%',
      props: {
        title: 'Customer Details',
        children: [
          {
            id: 'form-1',
            type: 'FormGroup',
            zone: 'content',
            props: {
              fields: [
                { name: 'name', label: 'Name', type: 'text' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'Phone', type: 'tel' },
              ],
            },
          },
        ],
      },
    },
  ],
};

export const dashboardSample: ScreenMetadata = {
  screen_id: 'sample-dashboard',
  layout: 'dashboard',
  components: [
    {
      id: 'header-1',
      type: 'Header',
      zone: 'top',
      props: {
        title: 'Analytics Dashboard',
        actions: [
          { label: 'Refresh', icon: 'refresh' },
          { label: 'Export', icon: 'download' },
        ],
      },
    },
    {
      id: 'card-1',
      type: 'Card',
      zone: 'content',
      width: '25%',
      props: {
        title: 'Total Users',
        value: '1,234',
        change: '+12%',
        trend: 'up',
      },
    },
    {
      id: 'card-2',
      type: 'Card',
      zone: 'content',
      width: '25%',
      props: {
        title: 'Revenue',
        value: '$45,678',
        change: '+8%',
        trend: 'up',
      },
    },
    {
      id: 'card-3',
      type: 'Card',
      zone: 'content',
      width: '25%',
      props: {
        title: 'Active Sessions',
        value: '567',
        change: '-3%',
        trend: 'down',
      },
    },
    {
      id: 'card-4',
      type: 'Card',
      zone: 'content',
      width: '25%',
      props: {
        title: 'Conversion Rate',
        value: '3.2%',
        change: '+0.5%',
        trend: 'up',
      },
    },
    {
      id: 'chart-1',
      type: 'Chart',
      zone: 'content',
      width: '50%',
      dataSource: '/api/analytics/revenue',
      props: {
        type: 'line',
        title: 'Revenue Trend',
      },
    },
    {
      id: 'chart-2',
      type: 'Chart',
      zone: 'content',
      width: '50%',
      dataSource: '/api/analytics/users',
      props: {
        type: 'bar',
        title: 'User Growth',
      },
    },
  ],
};

export const wizardSample: ScreenMetadata = {
  screen_id: 'sample-wizard',
  layout: 'wizard',
  components: [
    {
      id: 'step-1',
      type: 'FormGroup',
      zone: 'content',
      props: {
        step: 1,
        title: 'Personal Information',
        fields: [
          { name: 'firstName', label: 'First Name', type: 'text', required: true },
          { name: 'lastName', label: 'Last Name', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
        ],
      },
    },
    {
      id: 'step-2',
      type: 'FormGroup',
      zone: 'content',
      props: {
        step: 2,
        title: 'Account Details',
        fields: [
          { name: 'username', label: 'Username', type: 'text', required: true },
          { name: 'password', label: 'Password', type: 'password', required: true },
        ],
      },
    },
    {
      id: 'step-3',
      type: 'FormGroup',
      zone: 'content',
      props: {
        step: 3,
        title: 'Confirmation',
        fields: [
          { name: 'terms', label: 'I agree to terms and conditions', type: 'checkbox', required: true },
        ],
      },
    },
  ],
  settings: {
    totalSteps: 3,
    showProgressBar: true,
  },
};

export const schemaExamples = {
  'single-column': singleColumnSample,
  'two-column': twoColumnSample,
  dashboard: dashboardSample,
  wizard: wizardSample,
};