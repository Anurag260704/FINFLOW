import { motion } from 'framer-motion'
import SummaryCards from '../components/dashboard/SummaryCards'
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart'
import { SpendingDonut, MonthlyComparison } from '../components/dashboard/SpendingBreakdownChart'
import QuickStats from '../components/dashboard/QuickStats'

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <SummaryCards />
      <BalanceTrendChart />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mt-6">
        <SpendingDonut />
        <MonthlyComparison />
      </div>
      <QuickStats />
    </motion.div>
  )
}
