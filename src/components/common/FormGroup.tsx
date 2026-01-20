import React from 'react';
import { ComponentRegistry } from '@/engine/renderer/ComponentRegistry';

interface FormField {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
}

interface FormGroupProps {
  fields: FormField[];
  onSubmit?: (data: any) => void;
  initialValues?: Record<string, any>;
}

export const FormGroup: React.FC<FormGroupProps> = ({
  fields,
  onSubmit,
  initialValues = {},
}) => {
  const [formData, setFormData] = React.useState(initialValues);

  const handleChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map(field => {
        const Component = ComponentRegistry.get(
          field.type === 'text' || field.type === 'email' || field.type === 'password' || field.type === 'tel'
            ? 'Input'
            : field.type === 'select'
            ? 'Select'
            : field.type === 'textarea'
            ? 'TextArea'
            : field.type === 'checkbox'
            ? 'Checkbox'
            : 'Input'
        );

        if (!Component) return null;

        return (
          <Component
            key={field.name}
            name={field.name}
            label={field.label}
            type={field.type}
            required={field.required}
            placeholder={field.placeholder}
            options={field.options}
            value={formData[field.name] || ''}
            onChange={(e: any) =>
              handleChange(
                field.name,
                field.type === 'checkbox' ? e.target.checked : e.target.value
              )
            }
          />
        );
      })}
    </form>
  );
};