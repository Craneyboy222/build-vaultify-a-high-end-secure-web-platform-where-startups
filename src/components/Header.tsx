import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-700 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Enterprise App</h1>
      <Navigation />
    </header>
  );
};

export default Header;