import React from 'react'
import { NavLink } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { LogOut, Bot } from 'lucide-react'

const items = [
  { to: '/', label: 'Dashboard' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Messages' },
  { to: '/team', label: 'Team Members' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/settings', label: 'Settings' },
]

function Sidebar() {
  const { signOut } = useAuth()

  return (
    <aside className="w-64 hidden md:flex flex-col bg-[#071026] p-4 h-screen sticky top-0 border-r border-white/5">
      <div className="flex items-center gap-2 text-xl font-bold mb-8 text-white">
        <Bot className="w-6 h-6 text-[#00f6ff]" />
        AI Agency
      </div>
      <nav className="space-y-1 flex-1">
        {items.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm transition-all duration-200 ${isActive ? 'bg-gradient-to-r from-[#00f6ff]/10 to-[#9d4edd]/10 text-white border-l-2 border-[#00f6ff]' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={signOut}
        className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all duration-200 mt-2"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </aside>
  )
}

export default React.memo(Sidebar)
