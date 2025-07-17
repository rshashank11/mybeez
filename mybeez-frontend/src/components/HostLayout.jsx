import React from 'react';
import { Outlet } from 'react-router-dom'; // Import Outlet!
import Sidebar from './Sidebar';

const HostLayout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-100 h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default HostLayout;