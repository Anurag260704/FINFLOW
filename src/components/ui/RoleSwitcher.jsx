import useStore from '../../store/useStore'

export default function RoleSwitcher() {
  const role = useStore((s) => s.role)
  const setRole = useStore((s) => s.setRole)

  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-base">
      {['viewer', 'admin'].map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-200 ${
            role === r
              ? 'bg-cyan text-base shadow-md'
              : 'text-muted hover:text-foreground'
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  )
}
