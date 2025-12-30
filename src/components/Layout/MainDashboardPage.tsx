import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import Header from '@/features/Dashboard/components/Header';
// import Profiles from '@/features/Profiles/Profiles';
const MainDashboardPage = () => {
  return (
    <div className='flex'>
      <Sidebar />
      <main className='flex-1 p-6'>
      <Header/>
      {/* <Profiles
      /> */}
      <Outlet />
      </main>
    </div>
  );
}

export default MainDashboardPage;
