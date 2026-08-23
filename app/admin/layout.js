'use client'

import { useState } from 'react'
import TopNavbar from './TopNavbar'
import Sidebar from './Sidebar'
import AdminProtectedRoutes from '@/components/auth/AdminProtectedRoutes';
import { getActiveSeatBookings } from '@/firebase/firestore/bookings';

function Layout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getSeatInfo = async () => {
    console.log('button clicked!')
    const seatInfo = await getActiveSeatBookings("B-26")

    const seat = !seatInfo.length ? "No seat available" : seatInfo
    console.log(seat)
  }
  return (
    <AdminProtectedRoutes>
      <button onClick={getSeatInfo}>Get seat info</button>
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
