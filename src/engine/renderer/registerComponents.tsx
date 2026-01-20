import { ComponentRegistry } from './ComponentRegistry';

// Simple components
import React from 'react';

/**
 * Register basic HTML-based components
 */
export function registerBasicComponents() {
  // Header component
  ComponentRegistry.register('Header', ({ title, children, ...props }) => (
    <div className="flex items-center justify-between" {...props}>
      {title && <h1 className="text-2xl font-bold text-gray-900">{title}</h1>}
      {children}
    </div>
  ));

  // Footer component
  ComponentRegistry.register('Footer', ({ buttons, children, ...props }) => (
    <div className="flex items-center justify-end space-x-3" {...props}>
      {buttons?.map((button: any, index: number) => (
        <button
          key={index}
          className={`px-4 py-2 rounded-md font-medium ${
            button.variant === 'primary'
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          onClick={button.onClick}
        >
          {button.label}
        </button>
      ))}
      {children}
    </div>
  ));

  // Text component
  ComponentRegistry.register('Text', ({ content, className = '', ...props }) => (
    <p className={`text-gray-700 ${className}`} {...props}>
      {content}
    </p>
  ));

  // Image component
  ComponentRegistry.register('Image', ({ src, alt, className = '', ...props }) => (
    <img src={src} alt={alt} className={`max-w-full ${className}`} {...props} />
  ));

  // Input component
  ComponentRegistry.register('Input', ({ label, name, type = 'text', ...props }) => (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        {...props}
      />
    </div>
  ));

  // Button component
  ComponentRegistry.register('Button', ({ label, variant = 'primary', onClick, ...props }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-md font-medium ${
        variant === 'primary'
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : variant === 'secondary'
          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          : 'bg-red-600 text-white hover:bg-red-700'
      }`}
      {...props}
    >
      {label}
    </button>
  ));

  // Select component
  ComponentRegistry.register('Select', ({ label, name, options = [], ...props }) => (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        {...props}
      >
        {options.map((option: any) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  ));

  // TextArea component
  ComponentRegistry.register('TextArea', ({ label, name, rows = 4, ...props }) => (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        rows={rows}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        {...props}
      />
    </div>
  ));

  // Checkbox component
  ComponentRegistry.register('Checkbox', ({ label, name, ...props }) => (
    <div className="flex items-center mb-4">
      <input
        id={name}
        name={name}
        type="checkbox"
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        {...props}
      />
      {label && (
        <label htmlFor={name} className="ml-2 text-sm text-gray-700">
          {label}
        </label>
      )}
    </div>
  ));
}