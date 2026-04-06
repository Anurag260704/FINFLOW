import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { format } from 'date-fns'
import useStore from '../../store/useStore'
import { categories } from '../../data/mockData'

const emptyForm = {
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  date: format(new Date(), 'yyyy-MM-dd'),
  status: 'completed',
}

export default function AddTransactionModal({ open, onClose, editTransaction }) {
  const addTransaction = useStore((s) => s.addTransaction)
  const updateTransaction = useStore((s) => s.updateTransaction)

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editTransaction) {
      setForm({
        description: editTransaction.description,
        amount: String(Math.abs(editTransaction.amount)),
        category: editTransaction.category,
        type: editTransaction.type,
        date: format(new Date(editTransaction.date), 'yyyy-MM-dd'),
        status: editTransaction.status,
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [editTransaction, open])

  const validate = () => {
    const errs = {}
    if (!form.description.trim()) errs.description = 'Required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) errs.amount = 'Enter a valid positive number'
    if (!form.date) errs.date = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const amount = form.type === 'expense' ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount))
    const data = {
      description: form.description.trim(),
      amount,
      category: form.category,
      type: form.type,
      date: new Date(form.date).toISOString(),
      status: form.status,
    }

    if (editTransaction) {
      updateTransaction(editTransaction.id, data)
    } else {
      addTransaction(data)
    }
    onClose()
  }

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60]"
            style={{ background: 'var(--overlay-bg)' }}
            onClick={onClose}
          />
          <div className="fixed inset-0 flex items-center justify-center z-[70] p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="glass-strong rounded-2xl w-full max-w-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground">
                  {editTransaction ? 'Edit Transaction' : 'Add Transaction'}
                </h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground transition-colors"
                  style={{ background: 'var(--subtle-bg)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="Description" error={errors.description}>
                  <input
                    type="text"
                    value={form.description}
                    onChange={(e) => set('description', e.target.value)}
                    placeholder="e.g. Netflix Subscription"
                    className="input-field"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Amount" error={errors.amount}>
                    <input
                      type="number"
                      step="0.01"
                      value={form.amount}
                      onChange={(e) => set('amount', e.target.value)}
                      placeholder="0.00"
                      className="input-field"
                    />
                  </Field>
                  <Field label="Type">
                    <select value={form.type} onChange={(e) => set('type', e.target.value)} className="input-field">
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Category">
                    <select value={form.category} onChange={(e) => set('category', e.target.value)} className="input-field">
                      {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Date" error={errors.date}>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => set('date', e.target.value)}
                      className="input-field"
                    />
                  </Field>
                </div>

                <Field label="Status">
                  <select value={form.status} onChange={(e) => set('status', e.target.value)} className="input-field">
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </Field>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-surface text-sm font-medium text-muted hover:text-foreground border border-border transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-cyan text-base text-sm font-semibold hover:bg-cyan/90 transition-colors"
                  >
                    {editTransaction ? 'Update' : 'Add Transaction'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-danger mt-1">{error}</p>}
    </div>
  )
}
