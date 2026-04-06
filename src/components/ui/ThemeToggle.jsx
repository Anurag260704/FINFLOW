import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import useStore from '../../store/useStore'

export default function ThemeToggle() {
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-muted hover:text-foreground transition-colors overflow-hidden"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        key={theme}
        initial={{ y: isDark ? 20 : -20, opacity: 0, rotate: isDark ? 90 : -90 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        exit={{ y: isDark ? -20 : 20, opacity: 0, rotate: isDark ? -90 : 90 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber" />}
      </motion.div>
    </button>
  )
}
