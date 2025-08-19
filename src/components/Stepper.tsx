import React from 'react';

interface Step {
  title: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div aria-label="Stepper">
      <ol className="flex">
        {steps.map((step, index) => (
          <li key={index} className={`px-4 py-2 ${index === currentStep ? 'text-blue-600' : 'text-gray-500'}`}>{step.title}</li>
        ))}
      </ol>
      <div className="mt-4">
        {steps[currentStep].content}
      </div>
    </div>
  );
};

export default Stepper;