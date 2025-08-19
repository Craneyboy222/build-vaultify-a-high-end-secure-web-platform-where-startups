import React from 'react';
import { useState } from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          role="tooltip"
          className="absolute z-10 px-2 py-1 text-sm text-white bg-black rounded shadow-lg"
          style={{ bottom: '100%', left: '50%', transform: 'translateX(-50%)' }}
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
