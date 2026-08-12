'use client'

import { useState } from 'react'
import TopNavbar from './TopNavbar'
import Sidebar from './Sidebar'
import AdminProtectedRoutes from '@/components/auth/AdminProtectedRoutes';

function Layout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <AdminProtectedRoutes>
      <div>
        <TopNavbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className='flex w-full overflow-auto'>
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <div className='w-full'>
            {children}
          </div>
        </div>
      </div>
    </AdminProtectedRoutes>
  )
}

export default Layout
