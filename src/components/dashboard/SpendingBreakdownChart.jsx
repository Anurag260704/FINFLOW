import { useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { subMonths, startOfMonth, endOfMonth, format } from 'date-fns'
import Card from '../ui/Card'
import useStore from '../../store/useStore'
import { categoryColors } from '../../data/mockData'
import { getChartColors } from '../../data/chartTheme'

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip px-4 py-3">
      <p className="text-sm font-medium" style={{ color: payload[0].payload.color }}>
        {payload[0].name}
      </p>
      <p className="text-xs text-muted mt-1">${payload[0].value?.toLocaleString()}</p>
    </div>
  )
}

function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip px-4 py-3">
      <p className="text-xs text-muted mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-sm font-medium" style={{ color: p.fill }}>
          {p.name}: ${p.value?.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

export function SpendingDonut() {
  const transactions = useStore((s) => s.transactions)

  const { data, total } = useMemo(() => {
    const map = {}
    transactions.forEach((t) => {
      if (t.type === 'expense') {
        map[t.category] = (map[t.category] || 0) + Math.abs(t.amount)
      }
    })
    const items = Object.entries(map)
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: categoryColors[name] }))
      .sort((a, b) => b.value - a.value)
    return { data: items, total: items.reduce((s, i) => s + i.value, 0) }
  }, [transactions])

  return (
    <Card delay={0.5} className="flex flex-col">
      <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] text-foreground mb-4">
        Spending Breakdown
      </h3>
      <div className="flex flex-col lg:flex-row items-center gap-4 flex-1">
        <div className="relative w-48 h-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data} innerRadius={55} outerRadius={80}
                dataKey="value" paddingAngle={3} strokeWidth={0}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-xs text-muted">Total</p>
            <p className="text-lg font-bold text-foreground">${Math.round(total).toLocaleString()}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 min-w-0 w-full">
          {data.slice(0, 6).map((item) => (
            <div key={item.name} className="flex items-center gap-2 text-sm">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-muted truncate flex-1">{item.name}</span>
              <span className="font-medium text-foreground">${item.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export function MonthlyComparison() {
  const transactions = useStore((s) => s.transactions)
  const theme = useStore((s) => s.theme)
  const ch = getChartColors(theme)

  const data = useMemo(() => {
    const now = new Date()
    const months = []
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
      months.push({ month: format(d, 'MMM'), Income: Math.round(income), Expenses: Math.round(expense) })
    }
    return months
  }, [transactions])

  return (
    <Card delay={0.6} className="flex flex-col">
      <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] text-foreground mb-4">
        Monthly Comparison
      </h3>
      <div className="h-52 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={ch.grid} vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: ch.tick, fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: ch.tick, fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<BarTooltip />} />
            <Bar dataKey="Income" fill="#00D4AA" radius={[4, 4, 0, 0]} barSize={16} />
            <Bar dataKey="Expenses" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
