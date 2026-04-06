import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import Login from './pages/Login'
import useStore from './store/useStore'

const lightOverrides = {
  '--color-base': '#F1F5F9',
  '--color-surface': '#FFFFFF',
  '--color-surface-light': '#F8FAFC',
  '--color-border': '#E2E8F0',
  '--color-foreground': '#0F172A',
  '--color-foreground-secondary': '#334155',
  '--color-muted': '#64748B',
}

const darkDefaults = {
  '--color-base': '#0F1117',
  '--color-surface': '#1A1D27',
  '--color-surface-light': '#242836',
  '--color-border': '#2A2E3B',
  '--color-foreground': '#FFFFFF',
  '--color-foreground-secondary': '#D1D5DB',
  '--color-muted': '#6B7280',
}

function applyTheme(theme) {
  const root = document.documentElement
  const vars = theme === 'light' ? lightOverrides : darkDefaults

  if (theme === 'light') {
    root.classList.add('light')
    root.classList.remove('dark')
  } else {
    root.classList.add('dark')
    root.classList.remove('light')
  }

  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
}

function useThemeSync() {
  const theme = useStore((s) => s.theme)
  useEffect(() => {
    applyTheme(theme)
  }, [theme])
}

function SkeletonLoader() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton h-32 rounded-2xl" />
        ))}
      </div>
      <div className="skeleton h-80 rounded-2xl" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <div className="skeleton h-64 rounded-2xl" />
        <div className="skeleton h-64 rounded-2xl" />
      </div>
    </div>
  )
}

function PageRouter() {
  const activePage = useStore((s) => s.activePage)

  return (
    <AnimatePresence mode="wait">
      {activePage === 'dashboard' && <Dashboard key="dashboard" />}
      {activePage === 'transactions' && <Transactions key="transactions" />}
      {activePage === 'insights' && <Insights key="insights" />}
    </AnimatePresence>
  )
}

function DashboardApp() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Layout>
      {loading ? <SkeletonLoader /> : <PageRouter />}
    </Layout>
  )
}

export default function App() {
  const isAuthenticated = useStore((s) => s.isAuthenticated)
  useThemeSync()

  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <motion.div
          key="login"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <Login />
        </motion.div>
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <DashboardApp />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
