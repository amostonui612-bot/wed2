import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getCurrentUser,
  getAllApplications,
  searchApplications,
  updateApplicationStatus,
  getDashboardStats,
  signOutAdmin,
  VendorApplication,
} from '@/lib/supabase'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [apps, setApps] = useState<VendorApplication[]>([])
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 })
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedApp, setSelectedApp] = useState<VendorApplication | null>(null)
  const [notesDraft, setNotesDraft] = useState('')
  const [loading, setLoading] = useState(true)

  const loadData = async () => {
    setLoading(true)
    const { data } = await getAllApplications()
    const { data: statsData } = await getDashboardStats()
    setApps(data ?? [])
    if (statsData) setStats(statsData)
    setLoading(false)
  }

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      const user = await getCurrentUser()
      if (!user) {
        navigate('/admin/login')
        return
      }
      await loadData()
    }
    checkAuthAndLoad()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSearch = async () => {
    if (!search.trim()) {
      loadData()
      return
    }
    const { data } = await searchApplications(search.trim())
    setApps(data ?? [])
  }

  const filteredApps = apps.filter((a) => statusFilter === 'all' || a.status === statusFilter)

  const handleStatusChange = async (status: string) => {
    if (!selectedApp?.id) return
    await updateApplicationStatus(selectedApp.id, status, notesDraft)
    setSelectedApp(null)
    loadData()
  }

  const handleLogout = async () => {
    await signOutAdmin()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-navy text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Invest Fest Admin</h1>
        <button onClick={handleLogout} className="text-sm underline">Logout</button>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total },
            { label: 'Pending', value: stats.pending },
            { label: 'Approved', value: stats.approved },
            { label: 'Rejected', value: stats.rejected },
          ].map((s) => (
            <div key={s.label} className="card bg-white border p-4 text-center">
              <div className="text-2xl font-bold text-primary-orange">{s.value}</div>
              <div className="text-gray-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search by business name or email"
            className="input-field flex-1 min-w-[200px]"
          />
          <button onClick={handleSearch} className="btn-secondary">Search</button>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-auto">
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-3">Business Name</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="px-4 py-6 text-center text-gray-400">Loading...</td></tr>
              ) : filteredApps.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-6 text-center text-gray-400">No applications found</td></tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app.id} className="border-t">
                    <td className="px-4 py-3 font-semibold">{app.business_name}</td>
                    <td className="px-4 py-3">{app.email}</td>
                    <td className="px-4 py-3 capitalize">{app.status}</td>
                    <td className="px-4 py-3">{app.created_at ? new Date(app.created_at).toLocaleDateString() : ''}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => { setSelectedApp(app); setNotesDraft(app.admin_notes ?? '') }}
                        className="text-primary-orange font-semibold"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[85vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-primary-navy mb-4">{selectedApp.business_name}</h2>
            <div className="space-y-2 text-sm mb-4">
              <p><strong>Contact:</strong> {selectedApp.first_name} {selectedApp.last_name}</p>
              <p><strong>Email:</strong> {selectedApp.email}</p>
              <p><strong>Mobile:</strong> {selectedApp.mobile}</p>
              <p><strong>Address:</strong> {selectedApp.address}</p>
              <p><strong>Website:</strong> {selectedApp.website}</p>
              <p><strong>Industry:</strong> {selectedApp.industry_category}</p>
              <p><strong>Years in Business:</strong> {selectedApp.years_in_business}</p>
              <p><strong>Booth Zone:</strong> {selectedApp.booth_zone}</p>
            </div>
            <textarea
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Admin notes"
              className="input-field mb-4"
              rows={3}
            />
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => handleStatusChange('approved')} className="btn-primary">Approve</button>
              <button onClick={() => handleStatusChange('rejected')} className="btn-outline">Reject</button>
              <button onClick={() => handleStatusChange('pending')} className="btn-secondary">Mark Pending</button>
              <button onClick={() => setSelectedApp(null)} className="ml-auto text-gray-500">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
