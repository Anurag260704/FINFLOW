import { useMemo } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import { DollarSign, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react'
import { startOfMonth, subMonths, endOfMonth } from 'date-fns'
import useStore from '../../store/useStore'
import Card from '../ui/Card'

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
  const [display, setDisplay] = useState(0)
  const motionVal = useMotionValue(0)
  const rounded = useTransform(motionVal, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString()
  )

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration: 1.2,
      ease: [0.25, 0.46, 0.45, 0.94],
    })
    const unsubscribe = rounded.on('change', (v) => setDisplay(v))
    return () => {
      controls.stop()
      unsubscribe()
    }
  }, [value])

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

export default function SummaryCards() {
  const transactions = useStore((s) => s.transactions)

  const stats = useMemo(() => {
    const now = new Date()
    const thisMonthStart = startOfMonth(now)
    const lastMonthStart = startOfMonth(subMonths(now, 1))
    const lastMonthEnd = endOfMonth(subMonths(now, 1))

    let totalBalance = 0
    let thisIncome = 0
    let thisExpense = 0
    let lastIncome = 0
    let lastExpense = 0

    transactions.forEach((t) => {
      totalBalance += t.amount
      const d = new Date(t.date)

      if (d >= thisMonthStart) {
        if (t.type === 'income') thisIncome += t.amount
        else thisExpense += Math.abs(t.amount)
      }
      if (d >= lastMonthStart && d <= lastMonthEnd) {
        if (t.type === 'income') lastIncome += t.amount
        else lastExpense += Math.abs(t.amount)
      }
    })

    const savingsRate = thisIncome > 0 ? ((thisIncome - thisExpense) / thisIncome) * 100 : 0
    const lastSavingsRate = lastIncome > 0 ? ((lastIncome - lastExpense) / lastIncome) * 100 : 0

    const incomeTrend = lastIncome > 0 ? ((thisIncome - lastIncome) / lastIncome) * 100 : 0
    const expenseTrend = lastExpense > 0 ? ((thisExpense - lastExpense) / lastExpense) * 100 : 0
    const savingsTrend = savingsRate - lastSavingsRate

    return { totalBalance, thisIncome, thisExpense, savingsRate, incomeTrend, expenseTrend, savingsTrend }
  }, [transactions])

  const cards = [
    {
      label: 'Total Balance',
      value: stats.totalBalance,
      prefix: '$',
      trend: stats.incomeTrend,
      icon: DollarSign,
      iconBg: 'bg-success-dim',
      iconColor: 'text-success',
      glowClass: '',
    },
    {
      label: 'Monthly Income',
      value: stats.thisIncome,
      prefix: '$',
      trend: stats.incomeTrend,
      icon: TrendingUp,
      iconBg: 'bg-cyan-dim',
      iconColor: 'text-cyan',
      glowClass: 'hover:glow-cyan',
    },
    {
      label: 'Monthly Expenses',
      value: stats.thisExpense,
      prefix: '$',
      trend: stats.expenseTrend,
      icon: TrendingDown,
      iconBg: 'bg-amber-dim',
      iconColor: 'text-amber',
      glowClass: 'hover:glow-amber',
    },
    {
      label: 'Savings Rate',
      value: stats.savingsRate,
      suffix: '%',
      decimals: 1,
      trend: stats.savingsTrend,
      icon: PiggyBank,
      iconBg: 'bg-cyan-dim',
      iconColor: 'text-cyan',
      glowClass: 'hover:glow-cyan',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
      {cards.map((card, i) => (
        <Card key={card.label} delay={i * 0.08} className={`${card.glowClass} transition-shadow duration-300`}>
          <div className="flex items-start justify-between">
            <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center`}>
              <card.icon className={`w-5 h-5 ${card.iconColor}`} />
            </div>
            <TrendBadge value={card.trend} />
          </div>
          <div className="mt-4">
            <p className="text-sm text-muted">{card.label}</p>
            <p className="text-2xl font-bold mt-1 font-[family-name:var(--font-heading)] tracking-tight text-foreground">
              <AnimatedNumber
                value={card.value}
                prefix={card.prefix || ''}
                suffix={card.suffix || ''}
                decimals={card.decimals || 0}
              />
            </p>
          </div>
        </Card>
      ))}
    </div>
  )
}

function TrendBadge({ value }) {
  if (!value || !isFinite(value)) return null
  const isPositive = value >= 0
  return (
    <span
      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
        isPositive ? 'bg-success-dim text-success' : 'bg-danger-dim text-danger'
      }`}
    >
      {isPositive ? '+' : ''}
      {value.toFixed(1)}%
    </span>
  )
}
