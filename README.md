# FinFlow — Finance Dashboard

A premium dark-mode finance dashboard built with React, Vite, and Tailwind CSS. This is a frontend-only application using mock data, designed as a portfolio-grade SaaS finance product.

![FinFlow Dashboard](https://img.shields.io/badge/FinFlow-Dashboard-00D4AA?style=for-the-badge)

## Features

- **Dashboard** — Summary cards with animated counters, balance trend charts, spending breakdowns, and quick stats
- **Transactions** — Full CRUD table with sorting, filtering, pagination, search, and CSV export
- **Insights** — Spending heatmap, income breakdowns, financial health score, and AI-style smart observations
- **Role Switching** — Toggle between Viewer (read-only) and Admin (full CRUD) modes
- **Glassmorphism UI** — Semi-transparent cards with backdrop blur and subtle glow effects
- **Smooth Animations** — Page transitions, staggered card entrances, number count-ups, and micro-interactions
- **Responsive Design** — Optimized for desktop, tablet, and mobile with collapsible sidebar
- **Local Storage Persistence** — Transactions and role saved to localStorage via Zustand persist middleware
- **Skeleton Loaders** — Shimmer placeholders on initial load

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS v4 | Utility-first styling |
| Recharts | Data visualizations |
| Zustand | State management |
| Framer Motion | Animations |
| Lucide React | Icons |
| date-fns | Date formatting |

## Getting Started

```bash
# Clone and navigate to the project
cd finflow

# Install dependencies
npm install

# Start development server


```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Role Switching

The app supports two roles:

- **Viewer** — Read-only mode. Cannot add, edit, or delete transactions. A "Read-only" badge is visible in the header.
- **Admin** — Full access. Can add new transactions, edit existing ones, delete transactions, and export to CSV.

To switch roles, use the role switcher at the bottom of the sidebar. A toast notification confirms the switch.

## Project Structure

```
src/
├── components/
│   ├── layout/       # Sidebar, Header, Layout
│   ├── dashboard/    # Summary cards, charts, quick stats
│   ├── transactions/ # Table, filters, add/edit modal
│   ├── insights/     # 6 insight cards
│   └── ui/           # Card, Badge, RoleSwitcher
├── store/            # Zustand store with persist
├── data/             # Mock transaction data
├── pages/            # Dashboard, Transactions, Insights
└── App.jsx           # Root with skeleton loader & page routing
```

## Build for Production

```bash
npm run build
npm run preview
```

## License

MIT
