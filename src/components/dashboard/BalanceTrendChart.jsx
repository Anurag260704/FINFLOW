import { useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { subMonths, startOfMonth, endOfMonth, format } from 'date-fns'
import Card from '../ui/Card'
import useStore from '../../store/useStore'
import { getChartColors } from '../../data/chartTheme'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip px-4 py-3">
      <p className="text-xs text-muted mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-sm font-medium" style={{ color: p.color }}>
          {p.name}: ${p.value?.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions)
  const theme = useStore((s) => s.theme)
  const c = getChartColors(theme)

  const data = useMemo(() => {
    const months = []
    const now = new Date()
    for (let i = 5; i >= 0; i--) {
      const d = subMonths(now, i)
      const start = startOfMonth(d)
      const end = endOfMonth(d)
      let income = 0
      let expense = 0
      transactions.forEach((t) => {
        const td = new Date(t.date)
        if (td >= start && td <= end) {
          if (t.type === 'income') income += t.amount
          else expense += Math.abs(t.amount)
        }
      })
      months.push({
        month: format(d, 'MMM'),
        Income: Math.round(income),
        Expenses: Math.round(expense),
      })
    }
    return months
  }, [transactions])

  return (
    <Card delay={0.35} hover={false} className="mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] text-foreground">
          Balance Trend
        </h3>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan" /> Income
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span className="w-2.5 h-2.5 rounded-full bg-amber" /> Expenses
          </span>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00D4AA" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#00D4AA" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={c.grid} vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: c.tick, fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: c.tick, fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone" dataKey="Income" stroke="#00D4AA" strokeWidth={2.5}
              fill="url(#incomeGrad)" dot={false} activeDot={{ r: 6, fill: '#00D4AA', stroke: c.dotStroke, strokeWidth: 3 }}
            />
            <Area
              type="monotone" dataKey="Expenses" stroke="#F59E0B" strokeWidth={2.5}
              fill="url(#expenseGrad)" dot={false} activeDot={{ r: 6, fill: '#F59E0B', stroke: c.dotStroke, strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
