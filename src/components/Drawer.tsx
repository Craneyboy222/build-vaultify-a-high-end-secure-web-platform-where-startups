import React, { useState } from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} enter="transition ease-out duration-300" enterFrom="transform -translate-x-full" enterTo="transform translate-x-0" leave="transition ease-in duration-300" leaveFrom="transform translate-x-0" leaveTo="transform -translate-x-full">
      <div className="fixed inset-0 flex z-50">
        <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} aria-hidden="true"></div>
        <div className="relative max-w-xs w-full bg-white shadow-xl">
          {children}
          <button onClick={onClose} className="absolute top-0 right-0 p-4 focus:outline-none">Close</button>
        </div>
      </div>
    </Transition>
  );
};

export default Drawer;