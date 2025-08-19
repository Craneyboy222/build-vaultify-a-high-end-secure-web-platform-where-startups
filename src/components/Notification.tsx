import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 max-w-sm mx-auto" role="alert" aria-live="polite">
      <div className="flex justify-between">
        <div>
          <strong className="text-lg">{title}</strong>
          <p>{message}</p>
        </div>
        <button onClick={onClose} aria-label="Close notification">&times;</button>
      </div>
    </div>
  );
};

export default Notification;