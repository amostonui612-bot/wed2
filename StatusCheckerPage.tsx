import { useState } from 'react'
import { getApplicationStatus } from '@/lib/supabase'

const statusInfo: Record<string, { label: string; color: string; message: string }> = {
  pending: { label: 'Pending', color: 'text-yellow-600 bg-yellow-50', message: 'Your application is being reviewed.' },
  approved: { label: 'Approved', color: 'text-green-600 bg-green-50', message: "Congratulations! You're confirmed as a vendor." },
  rejected: { label: 'Rejected', color: 'text-red-600 bg-red-50', message: "We won't be moving forward with your application at this time." },
}

export default function StatusCheckerPage() {
  const [email, setEmail] = useState('')
  const [result, setResult] = useState<{ status: string; created_at: string; business_name: string } | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!email.trim()) {
      setError('Please enter an email address')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)
    const { data, error: fetchError } = await getApplicationStatus(email.trim())
    setLoading(false)
    if (fetchError || !data) {
      setError('No application found for that email address.')
      return
    }
    setResult(data)
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <h1 className="section-title text-center mb-2">Check Application Status</h1>
      <p className="text-center text-gray-600 mb-8">Enter the email you used to apply</p>

      <div className="flex gap-2 mb-6">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="input-field"
        />
        <button onClick={handleSearch} disabled={loading} className="btn-primary whitespace-nowrap">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

      {result && (
        <div className="card border p-6">
          <div className="font-bold text-primary-navy text-lg mb-1">{result.business_name}</div>
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${statusInfo[result.status]?.color}`}>
            {statusInfo[result.status]?.label ?? result.status}
          </div>
          <p className="text-gray-600 text-sm mb-2">{statusInfo[result.status]?.message}</p>
          <p className="text-gray-400 text-xs">Submitted {new Date(result.created_at).toLocaleDateString()}</p>
        </div>
      )}
    </div>
  )
}
