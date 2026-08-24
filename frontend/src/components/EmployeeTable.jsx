const DEPARTMENT_COLORS = {
  Engineering: 'bg-blue-50 text-blue-700 border-blue-100',
  Marketing: 'bg-purple-50 text-purple-700 border-purple-100',
  Finance: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Sales: 'bg-rose-50 text-rose-700 border-rose-100',
  HR: 'bg-amber-50 text-amber-700 border-amber-100',
}
const DEFAULT_TAG = 'bg-slate-50 text-slate-700 border-slate-100'

function initials(first, last) {
  return `${first?.[0] ?? ''}${last?.[0] ?? ''}`.toUpperCase()
}

function formatSalary(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="bg-card border border-line rounded-xl p-12 text-center">
        <p className="font-display font-700 text-ink">No employees yet</p>
        <p className="mt-1 text-sm text-muted">Add your first employee to see them here.</p>
      </div>
    )
  }

  return (
    <div className="bg-card border border-line rounded-xl overflow-hidden shadow-soft">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left text-xs text-muted uppercase tracking-wide">
            <th className="px-5 py-3 font-medium">Employee</th>
            <th className="px-5 py-3 font-medium">Department</th>
            <th className="px-5 py-3 font-medium text-right">Salary</th>
            <th className="px-5 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="border-b border-line last:border-0 hover:bg-surface/60 transition">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center text-xs font-semibold shrink-0">
                    {initials(emp.firstName, emp.lastName)}
                  </div>
                  <div>
                    <p className="font-medium text-ink">{emp.firstName} {emp.lastName}</p>
                    <p className="text-xs text-muted font-mono">ID {emp.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${DEPARTMENT_COLORS[emp.department] || DEFAULT_TAG}`}>
                  {emp.department}
                </span>
              </td>
              <td className="px-5 py-3.5 text-right font-mono text-ink">
                {formatSalary(emp.salary)}
              </td>
              <td className="px-5 py-3.5">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(emp)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-line text-ink hover:bg-surface transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(emp)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-red-100 text-red-600 hover:bg-red-50 transition"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
