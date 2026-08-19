import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInAdmin } from '@/lib/supabase'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error: signInError } = await signInAdmin(email, password)
    setLoading(false)
    if (signInError) {
      setError('Invalid email or password')
      return
    }
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-dark via-primary-navy to-primary-dark flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-primary-navy text-center mb-2">Admin Login</h1>
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="input-field" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="input-field" required />
        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}
