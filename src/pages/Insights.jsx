import { motion } from 'framer-motion'
import {
  TopSpendingCategory,
  MonthOverMonth,
  SpendingHeatmap,
  IncomeSourcesBreakdown,
  FinancialHealthScore,
  SmartObservations,
} from '../components/insights/InsightsPanel'

export default function Insights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6"
    >
      <TopSpendingCategory />
      <MonthOverMonth />
      <SpendingHeatmap />
      <IncomeSourcesBreakdown />
      <FinancialHealthScore />
      <SmartObservations />
    </motion.div>
  )
}
