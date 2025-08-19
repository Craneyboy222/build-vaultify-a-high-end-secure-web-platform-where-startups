import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <ul>
        <li className="mb-2">
          <a href="#" className="text-blue-700 hover:underline">Files</a>
        </li>
        <li className="mb-2">
          <a href="#" className="text-blue-700 hover:underline">Analytics</a>
        </li>
        <li className="mb-2">
          <a href="#" className="text-blue-700 hover:underline">Audit Logs</a>
        </li>
        <li className="mb-2">
          <a href="#" className="text-blue-700 hover:underline">Comments</a>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;