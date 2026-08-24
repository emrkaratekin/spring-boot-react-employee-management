import { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import StatCard from '../components/StatCard.jsx'
import EmployeeTable from '../components/EmployeeTable.jsx'
import EmployeeFormPanel from '../components/EmployeeFormPanel.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { listEmployees, createEmployee, updateEmployee, deleteEmployee } from '../api/employees.js'

export default function DashboardPage() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [search, setSearch] = useState('')

  const [panelOpen, setPanelOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const [pendingDelete, setPendingDelete] = useState(null)

  useEffect(() => {
    refresh()
  }, [])

  async function refresh() {
    setLoading(true)
    setLoadError('')
    try {
      const data = await listEmployees()
      setEmployees(data)
    } catch (err) {
      setLoadError('Could not load employees. Please check the API connection.')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return employees
    return employees.filter((e) =>
      `${e.firstName} ${e.lastName} ${e.department}`.toLowerCase().includes(q)
    )
  }, [employees, search])

  const totalPayroll = useMemo(
    () => employees.reduce((sum, e) => sum + Number(e.salary), 0),
    [employees]
  )
  const departmentCount = useMemo(
    () => new Set(employees.map((e) => e.department)).size,
    [employees]
  )
  const avgSalary = employees.length ? totalPayroll / employees.length : 0

  function openAddPanel() {
    setEditingEmployee(null)
    setFormError('')
    setPanelOpen(true)
  }

  function openEditPanel(employee) {
    setEditingEmployee(employee)
    setFormError('')
    setPanelOpen(true)
  }

  async function handleSubmit(payload) {
    setSubmitting(true)
    setFormError('')
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, payload)
      } else {
        await createEmployee(payload)
      }
      setPanelOpen(false)
      await refresh()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Could not save this employee.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleConfirmDelete() {
    if (!pendingDelete) return
    try {
      await deleteEmployee(pendingDelete.id)
      setPendingDelete(null)
      await refresh()
    } catch {
      setPendingDelete(null)
      setLoadError('Could not delete this employee. Please try again.')
    }
  }

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 min-h-screen">
        <header className="h-16 border-b border-line bg-card flex items-center justify-between px-6 sticky top-0 z-10">
          <div>
            <h1 className="font-display font-700 text-ink">Employees</h1>
          </div>
          <button
            onClick={openAddPanel}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-accent text-ink hover:bg-accent-dark transition"
          >
            + Add employee
          </button>
        </header>

        <div className="p-6 max-w-6xl mx-auto space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <StatCard label="Total employees" value={employees.length} />
            <StatCard label="Departments" value={departmentCount} />
            <StatCard
              label="Avg. salary"
              value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(avgSalary)}
              sublabel={`Total payroll: ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalPayroll)}`}
            />
          </div>

          <div className="flex items-center justify-between">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or department…"
              className="w-full max-w-xs rounded-lg border border-line bg-card px-3.5 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
            />
          </div>

          {loadError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {loadError}
            </p>
          )}

          {loading ? (
            <div className="bg-card border border-line rounded-xl p-12 text-center text-muted text-sm">
              Loading employees…
            </div>
          ) : (
            <EmployeeTable employees={filtered} onEdit={openEditPanel} onDelete={setPendingDelete} />
          )}
        </div>
      </main>

      <EmployeeFormPanel
        open={panelOpen}
        employee={editingEmployee}
        onClose={() => setPanelOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
        serverError={formError}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete employee?"
        description={pendingDelete ? `This will permanently remove ${pendingDelete.firstName} ${pendingDelete.lastName} from the roster.` : ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
