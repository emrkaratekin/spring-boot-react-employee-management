import { useAuth } from '../context/AuthContext.jsx'

export default function Sidebar() {
  const { username, logout } = useAuth()

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col bg-ink text-white h-screen sticky top-0">
      <div className="flex items-center gap-2 px-6 h-16 border-b border-white/10">
        <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center font-display font-800 text-ink text-xs">R</div>
        <span className="font-display font-700 tracking-tight">Roster</span>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10 text-sm font-medium">
          <DotIcon />
          Employees
        </div>
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs font-semibold uppercase">
            {username?.slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{username}</p>
            <button onClick={logout} className="text-xs text-white/50 hover:text-white transition">
              Sign out
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}

function DotIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="2" width="5" height="5" rx="1" fill="#F5A623" />
      <rect x="9" y="2" width="5" height="5" rx="1" fill="white" fillOpacity="0.3" />
      <rect x="2" y="9" width="5" height="5" rx="1" fill="white" fillOpacity="0.3" />
      <rect x="9" y="9" width="5" height="5" rx="1" fill="white" fillOpacity="0.3" />
    </svg>
  )
}
