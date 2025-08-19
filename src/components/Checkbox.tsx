import React from 'react';
import { useField } from 'formik';

type CheckboxProps = {
  children: React.ReactNode;
  name: string;
};

const Checkbox: React.FC<CheckboxProps> = ({ children, ...props }) => {
  const [field, meta] = useField({ ...props, type: 'checkbox' });

  return (
    <div className="flex items-center mb-4">
      <input
        type="checkbox"
        {...field}
        {...props}
        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
      />
      <label htmlFor={props.name} className="ml-2 block text-sm text-gray-900">
        {children}
      </label>
      {meta.touched && meta.error ? (
        <div className="text-red-600 text-sm mt-1">{meta.error}</div>
      ) : null}
    </div>
  );
};

export default Checkbox;
