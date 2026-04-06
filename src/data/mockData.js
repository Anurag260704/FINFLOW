import { format, subDays, subMonths, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns'

const now = new Date()
const d = (daysAgo) => format(subDays(now, daysAgo), "yyyy-MM-dd'T'HH:mm:ss")

export const categories = [
  'Food', 'Transport', 'Entertainment', 'Shopping',
  'Health', 'Utilities', 'Salary', 'Freelance', 'Investment', 'Rent'
]

export const categoryColors = {
  Food: '#F97316',
  Transport: '#3B82F6',
  Entertainment: '#A855F7',
  Shopping: '#EC4899',
  Health: '#00D4AA',
  Utilities: '#6366F1',
  Salary: '#00D4AA',
  Freelance: '#06B6D4',
  Investment: '#10B981',
  Rent: '#F59E0B',
}

export const transactions = [
  { id: 't1', date: d(1), description: 'Netflix Subscription', amount: -15.99, category: 'Entertainment', type: 'expense', status: 'completed' },
  { id: 't2', date: d(1), description: 'Salary Deposit', amount: 5200, category: 'Salary', type: 'income', status: 'completed' },
  { id: 't3', date: d(2), description: 'Uber Ride to Airport', amount: -34.50, category: 'Transport', type: 'expense', status: 'completed' },
  { id: 't4', date: d(3), description: 'Whole Foods Market', amount: -87.23, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't5', date: d(4), description: 'Freelance - Logo Design', amount: 850, category: 'Freelance', type: 'income', status: 'completed' },
  { id: 't6', date: d(5), description: 'Electric Bill', amount: -142.00, category: 'Utilities', type: 'expense', status: 'completed' },
  { id: 't7', date: d(6), description: 'Amazon Purchase', amount: -67.49, category: 'Shopping', type: 'expense', status: 'completed' },
  { id: 't8', date: d(7), description: 'Gym Membership', amount: -49.99, category: 'Health', type: 'expense', status: 'completed' },
  { id: 't9', date: d(8), description: 'Monthly Rent', amount: -1800, category: 'Rent', type: 'expense', status: 'completed' },
  { id: 't10', date: d(10), description: 'Stock Dividend - AAPL', amount: 124.50, category: 'Investment', type: 'income', status: 'completed' },
  { id: 't11', date: d(12), description: 'Spotify Premium', amount: -9.99, category: 'Entertainment', type: 'expense', status: 'completed' },
  { id: 't12', date: d(14), description: 'Trader Joe\'s Groceries', amount: -56.78, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't13', date: d(15), description: 'Freelance - Web Development', amount: 2400, category: 'Freelance', type: 'income', status: 'completed' },
  { id: 't14', date: d(16), description: 'Gas Station Fill-up', amount: -52.30, category: 'Transport', type: 'expense', status: 'completed' },
  { id: 't15', date: d(18), description: 'Pharmacy - Vitamins', amount: -32.99, category: 'Health', type: 'expense', status: 'completed' },
  { id: 't16', date: d(20), description: 'Internet Bill', amount: -79.99, category: 'Utilities', type: 'expense', status: 'pending' },
  { id: 't17', date: d(22), description: 'Target Shopping', amount: -134.55, category: 'Shopping', type: 'expense', status: 'completed' },
  { id: 't18', date: d(25), description: 'Movie Tickets', amount: -28.00, category: 'Entertainment', type: 'expense', status: 'completed' },
  { id: 't19', date: d(28), description: 'Chipotle Dinner', amount: -18.45, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't20', date: d(30), description: 'Salary Deposit', amount: 5200, category: 'Salary', type: 'income', status: 'completed' },
  { id: 't21', date: d(32), description: 'Metro Card Reload', amount: -127.00, category: 'Transport', type: 'expense', status: 'completed' },
  { id: 't22', date: d(35), description: 'Monthly Rent', amount: -1800, category: 'Rent', type: 'expense', status: 'completed' },
  { id: 't23', date: d(38), description: 'Freelance - UI Consultation', amount: 600, category: 'Freelance', type: 'income', status: 'completed' },
  { id: 't24', date: d(40), description: 'Costco Bulk Purchase', amount: -215.67, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't25', date: d(42), description: 'Water Bill', amount: -45.00, category: 'Utilities', type: 'expense', status: 'completed' },
  { id: 't26', date: d(45), description: 'Nike Running Shoes', amount: -159.00, category: 'Shopping', type: 'expense', status: 'completed' },
  { id: 't27', date: d(48), description: 'Dental Checkup', amount: -220.00, category: 'Health', type: 'expense', status: 'completed' },
  { id: 't28', date: d(50), description: 'Concert Tickets', amount: -185.00, category: 'Entertainment', type: 'expense', status: 'completed' },
  { id: 't29', date: d(55), description: 'Stock Dividend - MSFT', amount: 89.25, category: 'Investment', type: 'income', status: 'completed' },
  { id: 't30', date: d(58), description: 'Salary Deposit', amount: 5200, category: 'Salary', type: 'income', status: 'completed' },
  { id: 't31', date: d(60), description: 'Monthly Rent', amount: -1800, category: 'Rent', type: 'expense', status: 'completed' },
  { id: 't32', date: d(63), description: 'Sushi Restaurant', amount: -78.90, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't33', date: d(65), description: 'Lyft Rides (Weekly)', amount: -42.75, category: 'Transport', type: 'expense', status: 'completed' },
  { id: 't34', date: d(68), description: 'Apple Store - AirPods', amount: -249.99, category: 'Shopping', type: 'expense', status: 'completed' },
  { id: 't35', date: d(72), description: 'Freelance - Brand Strategy', amount: 1800, category: 'Freelance', type: 'income', status: 'pending' },
  { id: 't36', date: d(75), description: 'Electric Bill', amount: -138.50, category: 'Utilities', type: 'expense', status: 'completed' },
  { id: 't37', date: d(80), description: 'Starbucks (Monthly)', amount: -64.80, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't38', date: d(85), description: 'Salary Deposit', amount: 5200, category: 'Salary', type: 'income', status: 'completed' },
  { id: 't39', date: d(88), description: 'Monthly Rent', amount: -1800, category: 'Rent', type: 'expense', status: 'completed' },
  { id: 't40', date: d(90), description: 'Parking Garage Monthly', amount: -180.00, category: 'Transport', type: 'expense', status: 'completed' },
  { id: 't41', date: d(95), description: 'HBO Max Subscription', amount: -15.99, category: 'Entertainment', type: 'expense', status: 'completed' },
  { id: 't42', date: d(100), description: 'Freelance - App Prototype', amount: 3200, category: 'Freelance', type: 'income', status: 'completed' },
  { id: 't43', date: d(110), description: 'Salary Deposit', amount: 5200, category: 'Salary', type: 'income', status: 'completed' },
  { id: 't44', date: d(115), description: 'Monthly Rent', amount: -1800, category: 'Rent', type: 'expense', status: 'completed' },
  { id: 't45', date: d(120), description: 'Grocery Store', amount: -98.45, category: 'Food', type: 'expense', status: 'completed' },
  { id: 't46', date: d(130), description: 'Stock Dividend - GOOG', amount: 156.80, category: 'Investment', type: 'income', status: 'completed' },
  { id: 't47', date: d(140), description: 'Salary Deposit', amount: 5200, category: 'Salary', type: 'income', status: 'completed' },
  { id: 't48', date: d(150), description: 'Monthly Rent', amount: -1800, category: 'Rent', type: 'expense', status: 'completed' },
  { id: 't49', date: d(155), description: 'Transfer to Savings', amount: -500, category: 'Investment', type: 'expense', status: 'failed' },
  { id: 't50', date: d(160), description: 'Zara Clothing', amount: -212.00, category: 'Shopping', type: 'expense', status: 'completed' },
  { id: 't51', date: d(170), description: 'Freelance - Motion Graphics', amount: 1500, category: 'Freelance', type: 'income', status: 'completed' },
  { id: 't52', date: d(175), description: 'Phone Bill', amount: -85.00, category: 'Utilities', type: 'expense', status: 'completed' },
]

export function getMonthlyData() {
  const months = []
  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(now, i)
    const start = startOfMonth(monthDate)
    const end = endOfMonth(monthDate)
    const label = format(monthDate, 'MMM')

    let income = 0
    let expense = 0
    transactions.forEach(t => {
      const td = new Date(t.date)
      if (td >= start && td <= end) {
        if (t.type === 'income') income += t.amount
        else expense += Math.abs(t.amount)
      }
    })

    months.push({ month: label, income: Math.round(income), expense: Math.round(expense) })
  }
  return months
}

export function getCategoryBreakdown() {
  const map = {}
  transactions.forEach(t => {
    if (t.type === 'expense') {
      const cat = t.category
      map[cat] = (map[cat] || 0) + Math.abs(t.amount)
    }
  })
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: categoryColors[name] }))
    .sort((a, b) => b.value - a.value)
}

export function getIncomeBreakdown() {
  const map = {}
  transactions.forEach(t => {
    if (t.type === 'income') {
      const cat = t.category
      map[cat] = (map[cat] || 0) + t.amount
    }
  })
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: categoryColors[name] }))
    .sort((a, b) => b.value - a.value)
}

export function getDailySpending() {
  const days = eachDayOfInterval({
    start: subDays(now, 34),
    end: now
  })
  return days.map(day => {
    const dayStr = format(day, 'yyyy-MM-dd')
    let total = 0
    transactions.forEach(t => {
      if (t.date.startsWith(dayStr) && t.type === 'expense') {
        total += Math.abs(t.amount)
      }
    })
    return { date: day, amount: Math.round(total * 100) / 100 }
  })
}
