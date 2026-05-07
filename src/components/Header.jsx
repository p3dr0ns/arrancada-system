import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, Home, Trophy, Settings, LogOut, User } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export function Header() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 bg-dark-800 border-b border-dark-700 z-50 glass">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-dark-700 rounded-lg lg:hidden"
            >
              <Menu size={24} />
            </button>
            <Link to="/dashboard" className="flex items-center gap-2 text-xl font-bold gradient-text">
              <Trophy size={24} />
              <span className="hidden sm:inline">Arrancada</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <>
                <div className="hidden sm:flex items-center gap-2 text-sm">
                  <div className="w-10 h-10 rounded-full bg-gradient-accent flex-center text-white font-bold">
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">{user.displayName || user.email?.split('@')[0]}</span>
                    <span className="text-dark-400 text-xs">{user.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            className="fixed top-16 left-0 right-0 bottom-0 bg-dark-900 border-r border-dark-700 lg:hidden z-40"
          >
            <nav className="p-4 space-y-2">
              <NavLink
                to="/dashboard"
                icon={Home}
                label="Dashboard"
                active={location.pathname === '/dashboard'}
                onClick={() => setSidebarOpen(false)}
              />
              <NavLink
                to="/permissions"
                icon={User}
                label="Permissões"
                active={location.pathname === '/permissions'}
                onClick={() => setSidebarOpen(false)}
              />
              <NavLink
                to="/history"
                icon={Trophy}
                label="Histórico"
                active={location.pathname === '/history'}
                onClick={() => setSidebarOpen(false)}
              />
            </nav>
          </motion.div>
        )}
      </header>
    </>
  )
}

function NavLink({ to, icon: Icon, label, active, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        active ? 'bg-primary-500 text-white' : 'text-dark-300 hover:bg-dark-800'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  )
}
