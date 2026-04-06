import { useMemo } from 'react'
import { ShoppingBag, ArrowUp, CalendarClock, Clock } from 'lucide-react'
import { startOfMonth, endOfMonth, differenceInDays, format } from 'date-fns'
import useStore from '../../store/useStore'
import Card from '../ui/Card'

export default function QuickStats() {
  const transactions = useStore((s) => s.transactions)

  const stats = useMemo(() => {
    const now = new Date()
    const monthStart = startOfMonth(now)
    const monthEnd = endOfMonth(now)
    const daysInMonth = differenceInDays(monthEnd, monthStart) + 1
    const daysPassed = differenceInDays(now, monthStart) + 1
    const daysLeft = daysInMonth - daysPassed

    const catTotals = {}
    let biggestTx = null
    let thisMonthExpense = 0

    transactions.forEach((t) => {
      if (t.type === 'expense') {
        catTotals[t.category] = (catTotals[t.category] || 0) + Math.abs(t.amount)
        if (!biggestTx || Math.abs(t.amount) > Math.abs(biggestTx.amount)) {
          biggestTx = t
        }
      }
      const td = new Date(t.date)
      if (td >= monthStart && td <= now && t.type === 'expense') {
        thisMonthExpense += Math.abs(t.amount)
      }
    })

    const topCategory = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0]
    const avgDaily = daysPassed > 0 ? thisMonthExpense / daysPassed : 0

    return {
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
      biggestTx,
      avgDaily: Math.round(avgDaily),
      daysLeft,
    }
  }, [transactions])

  const items = [
    {
      icon: ShoppingBag,
      label: 'Top Category',
      value: stats.topCategory?.name || '—',
      sub: stats.topCategory ? `$${Math.round(stats.topCategory.amount).toLocaleString()} spent` : '',
      color: 'text-amber',
    },
    {
      icon: ArrowUp,
      label: 'Biggest Transaction',
      value: stats.biggestTx?.description || '—',
      sub: stats.biggestTx ? `$${Math.abs(stats.biggestTx.amount).toLocaleString()}` : '',
      color: 'text-danger',
    },
    {
      icon: CalendarClock,
      label: 'Avg. Daily Spend',
      value: `$${stats.avgDaily.toLocaleString()}`,
      sub: 'This month',
      color: 'text-cyan',
    },
    {
      icon: Clock,
      label: 'Days Left',
      value: `${stats.daysLeft}`,
      sub: 'Until month end',
      color: 'text-success',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mt-6">
      {items.map((item, i) => (
        <Card key={item.label} delay={0.7 + i * 0.08} className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center shrink-0">
            <item.icon className={`w-5 h-5 ${item.color}`} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted">{item.label}</p>
            <p className="text-sm font-semibold mt-0.5 truncate text-foreground">{item.value}</p>
            {item.sub && <p className="text-xs text-muted mt-0.5">{item.sub}</p>}
          </div>
        </Card>
      ))}
    </div>
  )
}
