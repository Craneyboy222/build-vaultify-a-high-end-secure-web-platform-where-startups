import React from 'react';
import { useRouter } from 'next/router';

const Navigation: React.FC = () => {
  const router = useRouter();
  return (
    <nav>
      <ul className="flex space-x-4">
        <li>
          <button onClick={() => router.push('/dashboard')} className="hover:underline">Dashboard</button>
        </li>
        <li>
          <button onClick={() => router.push('/settings')} className="hover:underline">Settings</button>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;