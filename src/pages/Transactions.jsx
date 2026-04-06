import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plus, Download } from 'lucide-react'
import useStore from '../store/useStore'
import TransactionFilters from '../components/transactions/TransactionFilters'
import TransactionTable from '../components/transactions/TransactionTable'
import AddTransactionModal from '../components/transactions/AddTransactionModal'

export default function Transactions() {
  const role = useStore((s) => s.role)
  const transactions = useStore((s) => s.transactions)
  const filter = useStore((s) => s.activeFilter)

  const [modalOpen, setModalOpen] = useState(false)
  const [editTx, setEditTx] = useState(null)

  const handleEdit = useCallback((tx) => {
    setEditTx(tx)
    setModalOpen(true)
  }, [])

  const handleClose = useCallback(() => {
    setModalOpen(false)
    setEditTx(null)
  }, [])

  const exportCSV = () => {
    const filtered = transactions.filter((t) => {
      if (filter.type !== 'all' && t.type !== filter.type) return false
      if (filter.category !== 'all' && t.category !== filter.category) return false
      if (filter.search && !t.description.toLowerCase().includes(filter.search.toLowerCase())) return false
      return true
    })

    const headers = ['Date', 'Description', 'Category', 'Amount', 'Type', 'Status']
    const rows = filtered.map((t) => [
      new Date(t.date).toLocaleDateString(),
      `"${t.description}"`,
      t.category,
      t.amount,
      t.type,
      t.status,
    ])

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'finflow-transactions.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <TransactionFilters />
        <div className="flex items-center gap-2">
          {role === 'admin' && (
            <>
              <button
                onClick={exportCSV}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                <Download className="w-4 h-4" /> Export
              </button>
              <button
                onClick={() => { setEditTx(null); setModalOpen(true) }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan text-base text-sm font-semibold hover:bg-cyan/90 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Transaction
              </button>
            </>
          )}
        </div>
      </div>

      <TransactionTable onEdit={handleEdit} />

      <AddTransactionModal
        open={modalOpen}
        onClose={handleClose}
        editTransaction={editTx}
      />
    </motion.div>
  )
}
