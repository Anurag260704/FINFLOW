import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { transactions as initialTransactions } from '../data/mockData'

const useStore = create(
  persist(
    (set, get) => ({
      transactions: initialTransactions,
      isAuthenticated: false,
      role: 'viewer',
      theme: 'dark',
      activeFilter: {
        type: 'all',
        category: 'all',
        dateRange: 'all',
        search: '',
      },
      activePage: 'dashboard',
      toasts: [],

      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),

      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark'
        set({ theme: next })
        get().addToast(`Switched to ${next} mode`, 'info')
      },

      setRole: (role) => {
        set({ role })
        get().addToast(`Switched to ${role === 'admin' ? 'Admin' : 'Viewer'} mode`, 'info')
      },

      setFilter: (key, value) =>
        set((s) => ({
          activeFilter: { ...s.activeFilter, [key]: value },
        })),

      resetFilters: () =>
        set({
          activeFilter: { type: 'all', category: 'all', dateRange: 'all', search: '' },
        }),

      addTransaction: (transaction) => {
        if (get().role !== 'admin') return
        set((s) => ({
          transactions: [
            { ...transaction, id: `t${Date.now()}` },
            ...s.transactions,
          ],
        }))
        get().addToast('Transaction added', 'success')
      },

      updateTransaction: (id, data) => {
        if (get().role !== 'admin') return
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...data } : t
          ),
        }))
        get().addToast('Transaction updated', 'success')
      },

      deleteTransaction: (id) => {
        if (get().role !== 'admin') return
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        }))
        get().addToast('Transaction deleted', 'success')
      },

      setActivePage: (page) => set({ activePage: page }),

      addToast: (message, type = 'info') => {
        const id = Date.now()
        set((s) => ({
          toasts: [...s.toasts, { id, message, type }],
        }))
        setTimeout(() => {
          set((s) => ({
            toasts: s.toasts.filter((t) => t.id !== id),
          }))
        }, 3000)
      },

      removeToast: (id) =>
        set((s) => ({
          toasts: s.toasts.filter((t) => t.id !== id),
        })),
    }),
    {
      name: 'finflow-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme,
      }),
    }
  )
)

export default useStore
