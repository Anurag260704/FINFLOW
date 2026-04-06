const variants = {
  completed: 'bg-success-dim text-success',
  pending: 'bg-amber-dim text-amber',
  failed: 'bg-danger-dim text-danger',
  income: 'bg-cyan-dim text-cyan',
  expense: 'bg-amber-dim text-amber',
  admin: 'bg-cyan-dim text-cyan',
  viewer: 'bg-surface-light text-muted',
}

export default function Badge({ variant = 'completed', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${variants[variant] || variants.completed} ${className}`}
    >
      {children}
    </span>
  )
}
