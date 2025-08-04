import React from 'react';
import { Outlet } from 'react-router-dom'; // Import Outlet!
import Sidebar from './Sidebar';

const HostLayout = ({ unreadCount }) => {
  return (
    <div className="flex">
      <Sidebar unreadCount={unreadCount}/>
      <main className="flex-1 bg-gray-100 h-[90vh]">
        <Outlet />
      </main>
    </div>
  );
};

export default HostLayout;