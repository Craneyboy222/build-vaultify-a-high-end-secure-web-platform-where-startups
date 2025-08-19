import React from 'react';
import { useField } from 'formik';

type RadioProps = {
  label: string;
  name: string;
  value: string;
};

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  const [field, meta] = useField({ ...props, type: 'radio' });

  return (
    <div className="flex items-center mb-4">
      <input
        type="radio"
        {...field}
        {...props}
        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
      />
      <label htmlFor={props.name} className="ml-3 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {meta.touched && meta.error ? (
        <div className="text-red-600 text-sm mt-1">{meta.error}</div>
      ) : null}
    </div>
  );
};

export default Radio;
