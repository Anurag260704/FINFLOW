import { LayoutDashboard, ArrowLeftRight, Lightbulb, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../store/useStore'
import RoleSwitcher from '../ui/RoleSwitcher'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

function Logo() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
      <rect width="40" height="40" rx="12" className="fill-cyan/10" />
      <path
        d="M12 28 L16 18 L20 22 L25 12 L28 12"
        stroke="#00D4AA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
      />
      <circle cx="28" cy="12" r="2.5" fill="#00D4AA" />
      <path
        d="M12 28 L16 18 L20 22 L25 12"
        stroke="#00D4AA" strokeWidth="0" fill="url(#logoGrad)" opacity="0.15"
      />
      <defs>
        <linearGradient id="logoGrad" x1="12" y1="12" x2="12" y2="28">
          <stop offset="0%" stopColor="#00D4AA" />
          <stop offset="100%" stopColor="#00D4AA" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M12 28 L16 18 L20 22 L25 12 L25 28 Z" fill="url(#logoGrad)" opacity="0.2" />
    </svg>
  )
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const activePage = useStore((s) => s.activePage)
  const setActivePage = useStore((s) => s.setActivePage)

  const handleNav = (id) => {
    setActivePage(id)
    onMobileClose?.()
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-6">
        <Logo />
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold font-[family-name:var(--font-heading)] tracking-tight text-foreground"
          >
            Fin<span className="text-cyan">Flow</span>
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-3 mt-4 space-y-1">
        {navItems.map((item) => {
          const isActive = activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                isActive
                  ? 'bg-cyan/10 text-cyan'
                  : 'text-muted hover:text-foreground'
              }`}
              style={!isActive ? { ['--tw-hover-bg']: 'var(--subtle-bg)' } : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-cyan rounded-r-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>

      <div className="px-3 pb-4 space-y-4">
        {!collapsed && <RoleSwitcher />}
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan to-blue-500 flex items-center justify-center text-xs font-bold text-base shrink-0">
            AT
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium truncate text-foreground">Anurag</p>
              <p className="text-xs text-muted truncate">anurag@finflow.io</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen glass-strong z-30 transition-all duration-300 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {sidebarContent}
        <button
          onClick={onToggle}
          className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-surface-light border border-border flex items-center justify-center text-muted hover:text-foreground transition-colors"
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'var(--overlay-bg)' }}
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-screen w-64 glass-strong z-50 lg:hidden"
            >
              <button
                onClick={onMobileClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground"
                style={{ background: 'var(--subtle-bg)' }}
              >
                <X className="w-4 h-4" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
