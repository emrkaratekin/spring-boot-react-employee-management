import { useEffect, useState } from 'react'

const emptyForm = { firstName: '', lastName: '', department: '', salary: '' }

export default function EmployeeFormPanel({ open, employee, onClose, onSubmit, submitting, serverError }) {
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (employee) {
      setForm({
        firstName: employee.firstName,
        lastName: employee.lastName,
        department: employee.department,
        salary: String(employee.salary),
      })
    } else {
      setForm(emptyForm)
    }
    setFormError('')
  }, [employee, open])

  if (!open) return null

  function handleChange(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setFormError('')

    if (!form.firstName.trim() || !form.lastName.trim() || !form.department.trim() || form.salary === '') {
      setFormError('All fields are required.')
      return
    }
    const salaryNumber = Number(form.salary)
    if (Number.isNaN(salaryNumber) || salaryNumber < 0) {
      setFormError('Salary must be a valid, non-negative number.')
      return
    }

    onSubmit({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      department: form.department.trim(),
      salary: salaryNumber,
    })
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-ink/30" onClick={onClose} />

      <div className="relative w-full max-w-md bg-card h-full shadow-soft flex flex-col animate-[slideIn_.2s_ease-out]">
        <div className="flex items-center justify-between px-6 h-16 border-b border-line">
          <h2 className="font-display font-700 text-ink">
            {employee ? 'Edit employee' : 'Add employee'}
          </h2>
          <button onClick={onClose} className="text-muted hover:text-ink transition" aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          <Field label="First name" value={form.firstName} onChange={handleChange('firstName')} placeholder="Jane" />
          <Field label="Last name" value={form.lastName} onChange={handleChange('lastName')} placeholder="Cooper" />
          <Field label="Department" value={form.department} onChange={handleChange('department')} placeholder="Engineering" />
          <Field label="Salary (annual, USD)" value={form.salary} onChange={handleChange('salary')} placeholder="65000" type="number" />

          {(formError || serverError) && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {formError || serverError}
            </p>
          )}
        </form>

        <div className="px-6 py-4 border-t border-line flex justify-end gap-3">
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2 text-sm font-medium rounded-lg border border-line text-ink hover:bg-surface transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-ink text-white hover:bg-ink/90 disabled:opacity-60 transition"
          >
            {submitting ? 'Saving…' : employee ? 'Save changes' : 'Add employee'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted mb-1.5">{label}</label>
      <input
        {...props}
        className="w-full rounded-lg border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
      />
    </div>
  )
}
