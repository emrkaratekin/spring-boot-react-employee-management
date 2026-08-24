import client from './client'

export const listEmployees = () => client.get('/employees').then((r) => r.data)

export const createEmployee = (payload) => client.post('/employees', payload).then((r) => r.data)

export const updateEmployee = (id, payload) => client.put(`/employees/${id}`, payload).then((r) => r.data)

export const deleteEmployee = (id) => client.delete(`/employees/${id}`)
