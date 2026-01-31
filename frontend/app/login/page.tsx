'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api, endpoints } from '@/lib/api'
import { Shield } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
    const router = useRouter()
    const [formData, setFormData] = useState({ username: '', password: '' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const form = new FormData()
            form.append('username', formData.username)
            form.append('password', formData.password)

            const response = await api.post('/api/login', form, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
            const { access_token } = response.data

            // Save token
            localStorage.setItem('faceguard_token', access_token)

            // Fetch user details to get ID
            const userRes = await api.get('/api/me', {
                headers: { Authorization: `Bearer ${access_token}` }
            })

            localStorage.setItem('faceguard_identity_id', userRes.data.id)

            router.push('/identity-owner')
        } catch (err: any) {
            const detail = err.response?.data?.detail
            setError(typeof detail === 'string' ? detail : JSON.stringify(detail) || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-md w-full">
                <div className="text-center mb-8">
                    <Shield className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
                    <p className="text-slate-400">Login to your Identity Owner account</p>
                </div>

                {error && (
                    <div className="bg-red-900/30 border border-red-500 text-red-300 p-3 rounded mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-slate-300 mb-2 text-sm">Email</label>
                        <input
                            type="email"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-slate-300 mb-2 text-sm">Password</label>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="text-center mt-6 text-slate-400 text-sm">
                    Don't have an account?{' '}
                    <Link href="/signup" className="text-blue-400 hover:text-blue-300 font-semibold">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    )
}
