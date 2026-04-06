import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingBag, TrendingUp, TrendingDown, Activity, BarChart3, Brain, Calendar,
} from 'lucide-react'
import { startOfMonth, subMonths, endOfMonth, format } from 'date-fns'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import useStore from '../../store/useStore'
import Card from '../ui/Card'
import { categoryColors, getIncomeBreakdown, getDailySpending } from '../../data/mockData'
import { getChartColors } from '../../data/chartTheme'

function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip px-3 py-2">
      <p className="text-xs text-muted">{label}</p>
      <p className="text-sm font-medium text-cyan">${payload[0]?.value?.toLocaleString()}</p>
    </div>
  )
}

export function TopSpendingCategory() {
  const transactions = useStore((s) => s.transactions)

  const { top, totalExpense } = useMemo(() => {
    const map = {}
    let totalExp = 0
    transactions.forEach((t) => {
      if (t.type === 'expense') {
        const abs = Math.abs(t.amount)
        map[t.category] = (map[t.category] || 0) + abs
        totalExp += abs
      }
    })
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1])
    return {
      top: entries[0] ? { name: entries[0][0], amount: entries[0][1] } : null,
      totalExpense: totalExp,
    }
  }, [transactions])

  if (!top) return null
  const pct = totalExpense > 0 ? (top.amount / totalExpense) * 100 : 0

  return (
    <Card delay={0.1}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-amber-dim flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-amber" />
        </div>
        <h3 className="font-semibold font-[family-name:var(--font-heading)] text-foreground">Top Spending Category</h3>
      </div>
      <p className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">{top.name}</p>
      <p className="text-sm text-muted mt-1">
        ${Math.round(top.amount).toLocaleString()} · {pct.toFixed(1)}% of expenses
      </p>
      <div className="mt-4 h-2.5 rounded-full bg-surface overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-full rounded-full"
          style={{ backgroundColor: categoryColors[top.name] }}
        />
      </div>
    </Card>
  )
}

export function MonthOverMonth() {
  const transactions = useStore((s) => s.transactions)

  const data = useMemo(() => {
    const now = new Date()
    const thisStart = startOfMonth(now)
    const lastStart = startOfMonth(subMonths(now, 1))
    const lastEnd = endOfMonth(subMonths(now, 1))

    let thisInc = 0, thisExp = 0, lastInc = 0, lastExp = 0
    transactions.forEach((t) => {
      const d = new Date(t.date)
      if (d >= thisStart) {
        if (t.type === 'income') thisInc += t.amount
        else thisExp += Math.abs(t.amount)
      }
      if (d >= lastStart && d <= lastEnd) {
        if (t.type === 'income') lastInc += t.amount
        else lastExp += Math.abs(t.amount)
      }
    })
    return { thisInc, thisExp, lastInc, lastExp }
  }, [transactions])

  const incDelta = data.lastInc ? ((data.thisInc - data.lastInc) / data.lastInc) * 100 : 0
  const expDelta = data.lastExp ? ((data.thisExp - data.lastExp) / data.lastExp) * 100 : 0

  return (
    <Card delay={0.2}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-cyan-dim flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-cyan" />
        </div>
        <h3 className="font-semibold font-[family-name:var(--font-heading)] text-foreground">Month over Month</h3>
      </div>
      <div className="space-y-4">
        <ComparisonRow
          label="Income"
          current={data.thisInc}
          previous={data.lastInc}
          delta={incDelta}
          positive={incDelta >= 0}
        />
        <ComparisonRow
          label="Expenses"
          current={data.thisExp}
          previous={data.lastExp}
          delta={expDelta}
          positive={expDelta <= 0}
        />
      </div>
    </Card>
  )
}

function ComparisonRow({ label, current, previous, delta, positive }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-muted">{label}</span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
          positive ? 'bg-success-dim text-success' : 'bg-danger-dim text-danger'
        }`}>
          {delta >= 0 ? '+' : ''}{delta.toFixed(1)}%
        </span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-lg font-bold text-foreground">${Math.round(current).toLocaleString()}</span>
        <span className="text-xs text-muted">vs ${Math.round(previous).toLocaleString()}</span>
      </div>
    </div>
  )
}

export function SpendingHeatmap() {
  const theme = useStore((s) => s.theme)
  const ch = getChartColors(theme)
  const dailyData = useMemo(() => getDailySpending(), [])
  const maxAmount = Math.max(...dailyData.map((d) => d.amount), 1)

  const weeks = []
  for (let w = 0; w < 5; w++) {
    weeks.push(dailyData.slice(w * 7, w * 7 + 7))
  }

  return (
    <Card delay={0.3}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-cyan-dim flex items-center justify-center">
          <Calendar className="w-5 h-5 text-cyan" />
        </div>
        <h3 className="font-semibold font-[family-name:var(--font-heading)] text-foreground">Spending Heatmap</h3>
      </div>
      <div className="flex flex-col gap-1.5">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex gap-1.5">
            {week.map((day, di) => {
              const intensity = day.amount > 0 ? Math.max(0.1, day.amount / maxAmount) : 0
              return (
                <div
                  key={di}
                  className="w-8 h-8 rounded-md cursor-pointer transition-transform hover:scale-110 group relative"
                  style={{
                    backgroundColor: day.amount > 0
                      ? `rgba(0, 212, 170, ${intensity})`
                      : ch.heatmapEmpty,
                  }}
                >
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded-lg bg-surface-light text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-foreground">
                    <p>{format(day.date, 'MMM d')}</p>
                    <p className="text-cyan">${day.amount}</p>
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-xs text-muted">
        <span>Less</span>
        {[0.1, 0.3, 0.5, 0.7, 1].map((o) => (
          <div key={o} className="w-4 h-4 rounded-sm" style={{ backgroundColor: `rgba(0, 212, 170, ${o})` }} />
        ))}
        <span>More</span>
      </div>
    </Card>
  )
}

export function IncomeSourcesBreakdown() {
  const theme = useStore((s) => s.theme)
  const ch = getChartColors(theme)
  const data = useMemo(() => getIncomeBreakdown(), [])

  return (
    <Card delay={0.4}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-success-dim flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-success" />
        </div>
        <h3 className="font-semibold font-[family-name:var(--font-heading)] text-foreground">Income Sources</h3>
      </div>
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: ch.tick, fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: ch.tickAlt, fontSize: 12 }} width={75} />
            <Tooltip content={<BarTooltip />} />
            <Bar dataKey="value" fill="#00D4AA" radius={[0, 6, 6, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export function FinancialHealthScore() {
  const transactions = useStore((s) => s.transactions)
  const theme = useStore((s) => s.theme)
  const ch = getChartColors(theme)

  const { score, label, color } = useMemo(() => {
    const now = new Date()
    const start = startOfMonth(now)
    let income = 0, expense = 0
    transactions.forEach((t) => {
      const d = new Date(t.date)
      if (d >= start) {
        if (t.type === 'income') income += t.amount
        else expense += Math.abs(t.amount)
      }
    })
    const rate = income > 0 ? ((income - expense) / income) * 100 : 0
    const s = Math.max(0, Math.min(100, rate))

    let l, c
    if (s < 20) { l = 'Poor'; c = '#EF4444' }
    else if (s < 40) { l = 'Fair'; c = '#F59E0B' }
    else if (s < 60) { l = 'Good'; c = '#00D4AA' }
    else { l = 'Excellent'; c = '#00D4AA' }

    return { score: Math.round(s), label: l, color: c }
  }, [transactions])

  const circumference = 2 * Math.PI * 70
  const offset = circumference - (score / 100) * circumference

  return (
    <Card delay={0.5}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-success-dim flex items-center justify-center">
          <Activity className="w-5 h-5 text-success" />
        </div>
        <h3 className="font-semibold font-[family-name:var(--font-heading)] text-foreground">Financial Health</h3>
      </div>
      <div className="flex flex-col items-center">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="70" fill="none" stroke={ch.gaugeTrack} strokeWidth="8" />
            <motion.circle
              cx="80" cy="80" r="70" fill="none" stroke={color} strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold font-[family-name:var(--font-heading)]" style={{ color }}>
              {score}
            </span>
            <span className="text-xs text-muted">/ 100</span>
          </div>
        </div>
        <p className="mt-3 text-sm font-semibold" style={{ color }}>{label}</p>
        <p className="text-xs text-muted mt-1">Based on your savings rate</p>
      </div>
    </Card>
  )
}

export function SmartObservations() {
  const transactions = useStore((s) => s.transactions)

  const observations = useMemo(() => {
    const now = new Date()
    const thisStart = startOfMonth(now)
    const lastStart = startOfMonth(subMonths(now, 1))
    const lastEnd = endOfMonth(subMonths(now, 1))
    const obs = []

    const catThis = {}
    const catLast = {}
    let bigDay = null
    let bigDayAmount = 0

    transactions.forEach((t) => {
      const d = new Date(t.date)
      if (t.type === 'expense') {
        if (d >= thisStart) {
          catThis[t.category] = (catThis[t.category] || 0) + Math.abs(t.amount)
          if (Math.abs(t.amount) > bigDayAmount) {
            bigDayAmount = Math.abs(t.amount)
            bigDay = format(d, 'MMMM d')
          }
        }
        if (d >= lastStart && d <= lastEnd) {
          catLast[t.category] = (catLast[t.category] || 0) + Math.abs(t.amount)
        }
      }
    })

    Object.keys(catThis).forEach((cat) => {
      if (catLast[cat] && catThis[cat] > catLast[cat]) {
        const pct = Math.round(((catThis[cat] - catLast[cat]) / catLast[cat]) * 100)
        if (pct > 5) {
          obs.push({
            icon: TrendingUp,
            text: `You spent ${pct}% more on ${cat} this month compared to last`,
            color: 'text-amber',
          })
        }
      }
    })

    if (bigDay) {
      obs.push({
        icon: Calendar,
        text: `Your highest expense day was ${bigDay} ($${Math.round(bigDayAmount)})`,
        color: 'text-danger',
      })
    }

    const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0)
    const saved = totalIncome - totalExpense
    if (saved > 0) {
      obs.push({
        icon: TrendingDown,
        text: `You've saved $${Math.round(saved).toLocaleString()} overall — keep it up!`,
        color: 'text-success',
      })
    }

    const pending = transactions.filter((t) => t.status === 'pending').length
    if (pending > 0) {
      obs.push({
        icon: Activity,
        text: `You have ${pending} pending transaction${pending > 1 ? 's' : ''} awaiting completion`,
        color: 'text-cyan',
      })
    }

    return obs.slice(0, 4)
  }, [transactions])

  return (
    <Card delay={0.6}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-cyan-dim flex items-center justify-center">
          <Brain className="w-5 h-5 text-cyan" />
        </div>
        <h3 className="font-semibold font-[family-name:var(--font-heading)] text-foreground">Smart Observations</h3>
      </div>
      <div className="space-y-3">
        {observations.map((obs, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-xl"
            style={{ background: 'var(--hover-bg)' }}
          >
            <obs.icon className={`w-4 h-4 mt-0.5 shrink-0 ${obs.color}`} />
            <p className="text-sm text-foreground-secondary leading-relaxed">{obs.text}</p>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}
