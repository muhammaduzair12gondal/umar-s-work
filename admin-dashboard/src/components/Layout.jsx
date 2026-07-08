import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

function Layout(){
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <Topbar />
        <main className="mt-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default React.memo(Layout)
