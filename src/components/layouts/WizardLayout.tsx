import React, { useState } from 'react';
import { ComponentConfig } from '@/types/metadata';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface WizardLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
  totalSteps?: number;
}

export const WizardLayout: React.FC<WizardLayoutProps> = ({
  components,
  renderComponent,
  totalSteps,
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  // Sort components by step
  const sortedComponents = [...components].sort((a, b) => {
    const stepA = a.props?.step || 1;
    const stepB = b.props?.step || 1;
    return stepA - stepB;
  });

  const steps = totalSteps || sortedComponents.length;
  const currentComponent = sortedComponents.find(
    c => (c.props?.step || 1) === currentStep
  );

  const handleNext = () => {
    if (currentStep < steps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep} of {steps}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round((currentStep / steps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / steps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-8">
          {currentComponent && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              {renderComponent(currentComponent)}
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} className="mr-2" />
            Previous
          </button>

          <div className="flex space-x-3">
            <button className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Save Draft
            </button>
            {currentStep < steps ? (
              <button
                onClick={handleNext}
                className="flex items-center px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Next
                <ChevronRight size={20} className="ml-2" />
              </button>
            ) : (
              <button className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700">
                Complete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};