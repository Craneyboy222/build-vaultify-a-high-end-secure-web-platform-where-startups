import React, { useState } from 'react';
import { AiOutlineMenu } from 'react-icons/ai';

interface MenuItem {
  id: string;
  label: string;
  onClick: () => void;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center w-10 h-10 text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-100"
        aria-label="Menu"
        aria-expanded={isOpen}
      >
        <AiOutlineMenu className="w-5 h-5" />
      </button>
      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={item.onClick}
              className="block w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
