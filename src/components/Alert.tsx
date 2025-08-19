import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClass = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  }[type];

  return (
    <div className={`p-4 rounded-md ${alertClass}`} role="alert" aria-live="assertive">
      <span>{message}</span>
      {onClose && <button onClick={onClose} aria-label="Close alert">&times;</button>}
    </div>
  );
};

export default Alert;