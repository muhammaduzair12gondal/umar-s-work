import React from 'react'
import useAuth from '../hooks/useAuth'

function Topbar() {
  const { user } = useAuth()

  return (
    <div className="flex items-center justify-between">
      <div className="text-lg font-semibold">Dashboard</div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-400 hidden sm:block">{user?.email}</span>
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00f6ff]/30 to-[#9d4edd]/30 flex items-center justify-center text-sm font-medium text-white border border-white/10">
          {user?.email?.charAt(0).toUpperCase() || 'A'}
        </div>
      </div>
    </div>
  )
}

export default React.memo(Topbar)
