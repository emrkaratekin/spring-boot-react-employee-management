export default function StatCard({ label, value, sublabel }) {
  return (
    <div className="bg-card border border-line rounded-xl p-5 shadow-soft">
      <p className="text-xs font-medium text-muted uppercase tracking-wide">{label}</p>
      <p className="mt-2 font-display text-2xl font-700 text-ink">{value}</p>
      {sublabel && <p className="mt-1 text-xs text-muted">{sublabel}</p>}
    </div>
  )
}
