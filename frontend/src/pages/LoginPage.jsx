import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const { login, error, loading, isAuthenticated } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await login(username, password)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: brand panel */}
      <div className="hidden lg:flex flex-col justify-between bg-ink text-white p-12 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-accent/10" />
        <div className="absolute -right-10 top-40 w-64 h-64 rounded-full border border-accent/20" />

        <div className="relative">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center font-display font-800 text-ink text-sm">R</div>
            <span className="font-display font-700 text-lg tracking-tight">Roster</span>
          </div>
        </div>

        <div className="relative max-w-sm">
          <p className="font-display text-3xl font-700 leading-tight">
            Every employee record, one clean view.
          </p>
          <p className="mt-4 text-white/60 text-sm leading-relaxed">
            Roster keeps headcount, departments, and compensation in a
            single place — searchable, auditable, and fast to update.
          </p>
        </div>

        <div className="relative flex items-center gap-6 text-xs text-white/40 font-mono">
          <span>ROSTER v2.0</span>
          <span>·</span>
          <span>SPRING BOOT + REACT</span>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center font-display font-800 text-ink text-sm">R</div>
            <span className="font-display font-700 text-lg tracking-tight">Roster</span>
          </div>

          <h1 className="font-display text-2xl font-700 text-ink">Welcome back</h1>
          <p className="mt-1 text-sm text-muted">Sign in to manage your team.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="username" className="block text-xs font-medium text-muted mb-1.5">
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
                placeholder="admin"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-muted mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-ink text-white text-sm font-medium py-2.5 hover:bg-ink/90 disabled:opacity-60 transition"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-xs text-muted">
            Demo credentials: <span className="font-mono text-ink">admin</span> /{' '}
            <span className="font-mono text-ink">admin123</span>
          </p>
        </div>
      </div>
    </div>
  )
}
