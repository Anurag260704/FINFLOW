import { Search } from 'lucide-react'
import useStore from '../../store/useStore'
import { categories } from '../../data/mockData'

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'income', label: 'Income' },
  { key: 'expense', label: 'Expense' },
]

const dateRanges = [
  { key: 'all', label: 'All Time' },
  { key: 'this-month', label: 'This Month' },
  { key: 'last-month', label: 'Last Month' },
  { key: 'last-3-months', label: 'Last 3 Months' },
]

export default function TransactionFilters() {
  const filter = useStore((s) => s.activeFilter)
  const setFilter = useStore((s) => s.setFilter)

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-wrap">
      <div className="flex items-center gap-1 p-1 rounded-xl bg-surface">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter('type', tab.key)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter.type === tab.key
                ? 'bg-cyan text-base'
                : 'text-muted hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <select
        value={filter.category}
        onChange={(e) => setFilter('category', e.target.value)}
        className="bg-surface border border-border rounded-xl px-3 py-2 text-sm text-foreground outline-none focus:border-cyan/50 transition-colors"
      >
        <option value="all">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={filter.dateRange}
        onChange={(e) => setFilter('dateRange', e.target.value)}
        className="bg-surface border border-border rounded-xl px-3 py-2 text-sm text-foreground outline-none focus:border-cyan/50 transition-colors"
      >
        {dateRanges.map((r) => (
          <option key={r.key} value={r.key}>{r.label}</option>
        ))}
      </select>

      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface border border-border focus-within:border-cyan/50 transition-colors sm:hidden">
        <Search className="w-4 h-4 text-muted" />
        <input
          type="text"
          placeholder="Search..."
          value={filter.search}
          onChange={(e) => setFilter('search', e.target.value)}
          className="bg-transparent text-sm text-foreground placeholder:text-muted outline-none w-full"
        />
      </div>
    </div>
  )
}
