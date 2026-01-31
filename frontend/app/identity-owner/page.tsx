'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { User, Upload, CheckCircle, XCircle, Clock, Shield } from 'lucide-react'
import { api, endpoints } from '@/lib/api'

export default function IdentityOwnerDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'register' | 'requests'>('register')
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [identityId, setIdentityId] = useState('')
  const [consentRequests, setConsentRequests] = useState<any[]>([])
  const [loadingRequests, setLoadingRequests] = useState(false)

  // Load identity ID from local storage on mount
  useEffect(() => {
    const storedId = localStorage.getItem('faceguard_identity_id')
    if (storedId) {
      setIdentityId(storedId)
      // Automatically switch to requests tab if we have an ID
      setActiveTab('requests')
    }
  }, [])

  // Save specific identity ID to local storage when it changes (only if not empty)
  useEffect(() => {
    if (identityId) {
      localStorage.setItem('faceguard_identity_id', identityId)
    }
  }, [identityId])

  const handleLogout = () => {
    localStorage.removeItem('faceguard_identity_id')
    setIdentityId('')
    setActiveTab('register')
    setMessage('Logged out successfully')
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!imageFile) {
      setMessage('Please select an image')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('name', formData.name)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('image', imageFile)

      const response = await api.post(endpoints.registerFace, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setIdentityId(response.data.identity_id)
      setMessage('Face registered successfully!')
      setFormData({ name: '', email: '' })
      setImageFile(null)
    } catch (error: any) {
      const detail = error.response?.data?.detail
      setMessage(typeof detail === 'string' ? detail : JSON.stringify(detail) || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const loadConsentRequests = async () => {
    if (!identityId) return

    setLoadingRequests(true)
    try {
      const response = await api.get(endpoints.consentRequests, {
        params: { identity_owner_id: identityId }
      })
      setConsentRequests(response.data.requests || [])
    } catch (error) {
      console.error('Failed to load consent requests', error)
    } finally {
      setLoadingRequests(false)
    }
  }

  const handleApprove = async (requestId: string) => {
    try {
      const formData = new FormData()
      formData.append('consent_request_id', requestId)
      formData.append('identity_owner_id', identityId)

      await api.post(endpoints.approveConsent, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setMessage('Consent approved successfully!')
      loadConsentRequests()
    } catch (error: any) {
      const detail = error.response?.data?.detail
      setMessage(typeof detail === 'string' ? detail : JSON.stringify(detail) || 'Approval failed')
    }
  }

  const handleReject = async (requestId: string) => {
    try {
      const formData = new FormData()
      formData.append('consent_request_id', requestId)
      formData.append('identity_owner_id', identityId)

      await api.post(endpoints.rejectConsent, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setMessage('Consent rejected successfully!')
      loadConsentRequests()
    } catch (error: any) {
      const detail = error.response?.data?.detail
      setMessage(typeof detail === 'string' ? detail : JSON.stringify(detail) || 'Rejection failed')
    }
  }

  useEffect(() => {
    if (activeTab === 'requests' && identityId) {
      loadConsentRequests()
    }
  }, [activeTab, identityId])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => router.push('/')}
              className="text-slate-400 hover:text-white"
            >
              ← Back to Home
            </button>
            {identityId && (
              <button
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 text-sm font-semibold px-3 py-1 border border-red-400/30 rounded-lg hover:bg-red-900/20 transition-colors"
              >
                Logout / Reset ID
              </button>
            )}
          </div>
          <div className="flex items-center gap-3 mb-2">
            <User className="w-8 h-8 text-blue-400" />
            <h1 className="text-4xl font-bold text-white">Identity Owner Dashboard</h1>
          </div>
          <p className="text-slate-400">Register your face and manage consent requests</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('register')}
            className={`px-4 py-2 font-semibold ${activeTab === 'register'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-slate-400 hover:text-white'
              }`}
          >
            Register Face
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 font-semibold ${activeTab === 'requests'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-slate-400 hover:text-white'
              }`}
          >
            Consent Requests
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${message.includes('success') || message.includes('approved') || message.includes('rejected')
            ? 'bg-green-900/30 border border-green-500 text-green-300'
            : 'bg-red-900/30 border border-red-500 text-red-300'
            }`}>
            {message}
          </div>
        )}

        {/* Register Tab */}
        {activeTab === 'register' && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-2xl">
            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="block text-white mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2">Face Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  required
                />
                <p className="text-slate-400 text-sm mt-2">
                  Upload a clear photo of your face. Only embeddings will be stored, not the image.
                </p>
              </div>

              {identityId && (
                <div className="p-4 bg-slate-700 rounded-lg">
                  <p className="text-sm text-slate-300">Identity ID:</p>
                  <p className="text-white font-mono text-sm">{identityId}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    Save this ID to view consent requests
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Registering...' : 'Register Face'}
              </button>
            </form>
          </div>
        )}

        {/* Consent Requests Tab */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            {!identityId ? (
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
                <p className="text-slate-400">Please register your face first to view consent requests</p>
              </div>
            ) : (
              <>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <label className="block text-white mb-2">Your Identity ID</label>
                  <input
                    type="text"
                    value={identityId}
                    onChange={(e) => setIdentityId(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white font-mono text-sm"
                    placeholder="Enter your identity ID"
                  />
                  <button
                    onClick={loadConsentRequests}
                    className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                  >
                    Load Requests
                  </button>
                </div>

                {loadingRequests ? (
                  <div className="text-center text-slate-400 py-8">Loading...</div>
                ) : consentRequests.length === 0 ? (
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
                    <Clock className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">No consent requests found</p>
                  </div>
                ) : (
                  consentRequests.map((request) => (
                    <div
                      key={request.request_id}
                      className="bg-slate-800 border border-slate-700 rounded-lg p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            {request.status === 'approved' && (
                              <CheckCircle className="w-5 h-5 text-green-400" />
                            )}
                            {request.status === 'rejected' && (
                              <XCircle className="w-5 h-5 text-red-400" />
                            )}
                            {request.status === 'pending' && (
                              <Clock className="w-5 h-5 text-yellow-400" />
                            )}
                            <span className="text-white font-semibold">
                              Content ID: {request.content_id.slice(0, 8)}...
                            </span>
                          </div>
                          <p className="text-slate-400 text-sm">
                            Confidence: {(request.confidence_score * 100).toFixed(1)}%
                          </p>
                          <p className="text-slate-400 text-sm">
                            Created: {new Date(request.created_at).toLocaleString()}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${request.status === 'approved'
                          ? 'bg-green-900/30 text-green-300'
                          : request.status === 'rejected'
                            ? 'bg-red-900/30 text-red-300'
                            : 'bg-yellow-900/30 text-yellow-300'
                          }`}>
                          {request.status.toUpperCase()}
                        </span>
                      </div>

                      {request.status === 'pending' && (
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleApprove(request.request_id)}
                            className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(request.request_id)}
                            className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

