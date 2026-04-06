import { format } from 'date-fns'
import { Search, Bell, Menu } from 'lucide-react'
import useStore from '../../store/useStore'
import Badge from '../ui/Badge'
import ThemeToggle from '../ui/ThemeToggle'

const pageTitles = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  insights: 'Insights',
}

export default function Header({ onMenuOpen }) {
  const activePage = useStore((s) => s.activePage)
  const role = useStore((s) => s.role)
  const setFilter = useStore((s) => s.setFilter)
  const search = useStore((s) => s.activeFilter.search)

  return (
    <header className="flex items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuOpen}
          className="lg:hidden w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-muted hover:text-foreground transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold font-[family-name:var(--font-heading)] tracking-tight text-foreground">
            {pageTitles[activePage]}
          </h1>
          <p className="text-sm text-muted mt-0.5">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border focus-within:border-cyan/50 transition-colors">
          <Search className="w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setFilter('search', e.target.value)}
            className="bg-transparent text-sm text-foreground placeholder:text-muted outline-none w-40 lg:w-56"
          />
        </div>

        <ThemeToggle />

        <button className="relative w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-muted hover:text-foreground transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan" />
        </button>

        <Badge variant={role}>{role}</Badge>

        {role === 'viewer' && (
          <span className="hidden md:inline text-xs text-muted bg-surface-light px-2.5 py-1 rounded-lg">
            Read-only
          </span>
        )}
      </div>
    </header>
  )
}
