import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, startOfMonth, subMonths, endOfMonth } from 'date-fns'
import { Pencil, Trash2, ChevronUp, ChevronDown, FileX2, ChevronLeft, ChevronRight } from 'lucide-react'
import useStore from '../../store/useStore'
import Badge from '../ui/Badge'
import { categoryColors } from '../../data/mockData'

const COLUMNS = [
  { key: 'date', label: 'Date' },
  { key: 'description', label: 'Description' },
  { key: 'category', label: 'Category' },
  { key: 'amount', label: 'Amount' },
  { key: 'status', label: 'Status' },
]

const PER_PAGE = 10

export default function TransactionTable({ onEdit }) {
  const transactions = useStore((s) => s.transactions)
  const filter = useStore((s) => s.activeFilter)
  const role = useStore((s) => s.role)
  const deleteTransaction = useStore((s) => s.deleteTransaction)

  const [sortKey, setSortKey] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    const now = new Date()
    return transactions.filter((t) => {
      if (filter.type !== 'all' && t.type !== filter.type) return false
      if (filter.category !== 'all' && t.category !== filter.category) return false
      if (filter.search && !t.description.toLowerCase().includes(filter.search.toLowerCase())) return false

      if (filter.dateRange !== 'all') {
        const td = new Date(t.date)
        if (filter.dateRange === 'this-month') {
          if (td < startOfMonth(now)) return false
        } else if (filter.dateRange === 'last-month') {
          const lmStart = startOfMonth(subMonths(now, 1))
          const lmEnd = endOfMonth(subMonths(now, 1))
          if (td < lmStart || td > lmEnd) return false
        } else if (filter.dateRange === 'last-3-months') {
          if (td < startOfMonth(subMonths(now, 3))) return false
        }
      }
      return true
    })
  }, [transactions, filter])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let aVal = a[sortKey]
      let bVal = b[sortKey]
      if (sortKey === 'date') {
        aVal = new Date(aVal).getTime()
        bVal = new Date(bVal).getTime()
      }
      if (sortKey === 'amount') {
        aVal = Math.abs(aVal)
        bVal = Math.abs(bVal)
      }
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
      return 0
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE))
  const paginated = sorted.slice(page * PER_PAGE, (page + 1) * PER_PAGE)

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('desc') }
    setPage(0)
  }

  if (sorted.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 mt-4 flex flex-col items-center justify-center text-center">
        <FileX2 className="w-12 h-12 text-muted mb-4" />
        <h3 className="text-lg font-semibold text-muted">No transactions found</h3>
        <p className="text-sm text-muted/60 mt-1">Try adjusting your filters</p>
      </div>
    )
  }

  return (
    <div className="glass rounded-2xl mt-4 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="text-left px-4 py-3 text-xs font-medium text-muted uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors select-none"
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (
                      sortDir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </span>
                </th>
              ))}
              {role === 'admin' && <th className="px-4 py-3 text-xs font-medium text-muted uppercase tracking-wider">Actions</th>}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {paginated.map((t, i) => (
                <motion.tr
                  key={t.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.03 }}
                  className="border-b border-border/50 transition-colors"
                  style={{ ['--tw-hover-bg']: 'var(--hover-bg)' }}
                >
                  <td className="px-4 py-3.5 text-sm text-muted whitespace-nowrap">
                    {format(new Date(t.date), 'MMM d, yyyy')}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-medium text-foreground">{t.description}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: `${categoryColors[t.category]}20`,
                        color: categoryColors[t.category],
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: categoryColors[t.category] }} />
                      {t.category}
                    </span>
                  </td>
                  <td className={`px-4 py-3.5 text-sm font-semibold tabular-nums ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                    {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant={t.status}>{t.status}</Badge>
                  </td>
                  {role === 'admin' && (
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onEdit?.(t)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-cyan hover:bg-cyan/10 transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-danger hover:bg-danger/10 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  )}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
        <p className="text-xs text-muted">
          Showing {page * PER_PAGE + 1}-{Math.min((page + 1) * PER_PAGE, sorted.length)} of {sorted.length}
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                page === i ? 'bg-cyan text-base' : 'text-muted hover:text-foreground'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
