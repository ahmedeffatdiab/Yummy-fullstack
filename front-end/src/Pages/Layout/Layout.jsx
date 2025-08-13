import React from 'react'
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
const Layout = () => {
  return (
    <div className="flex dark:bg-gray-900 text-black dark:text-white">
      <Sidebar/>
      <div className="flex justify-center min-h-screen w-full ">
        <div className="pl-[40px] sm:mr-2 w-full  sm:pl-6 md:px-12 lg:container">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout


