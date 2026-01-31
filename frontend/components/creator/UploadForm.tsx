'use client'

import { useState } from 'react'
import { Upload, CheckCircle, Clock, XCircle, Download, Shield } from 'lucide-react'
import { api, endpoints } from '@/lib/api'

export function UploadForm() {
    const [creatorId, setCreatorId] = useState('')
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [uploadResult, setUploadResult] = useState<any>(null)
    const [verificationStatus, setVerificationStatus] = useState<any>(null)
    const [checkingStatus, setCheckingStatus] = useState(false)

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!imageFile || !creatorId) {
            setMessage('Please provide creator ID and select an image')
            return
        }

        setLoading(true)
        setMessage('')

        try {
            const formData = new FormData()
            formData.append('creator_id', creatorId)
            formData.append('image', imageFile)

            const response = await api.post(endpoints.uploadContent, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })

            setUploadResult(response.data)
            setMessage('Content uploaded successfully!')
            setImageFile(null)

            // Auto-check status after a delay
            setTimeout(() => {
                if (response.data.content_id) {
                    checkStatus(response.data.content_id)
                }
            }, 2000)
        } catch (error: any) {
            setMessage(error.response?.data?.detail || 'Upload failed')
        } finally {
            setLoading(false)
        }
    }

    const checkStatus = async (contentId: string) => {
        setCheckingStatus(true)
        try {
            const response = await api.get(endpoints.verifyStatus(contentId))
            setVerificationStatus(response.data)
        } catch (error: any) {
            setMessage(error.response?.data?.detail || 'Failed to check status')
        } finally {
            setCheckingStatus(false)
        }
    }

    const handleDownload = async (contentId: string) => {
        try {
            const response = await api.get(endpoints.downloadContent(contentId), {
                responseType: 'blob'
            })

            const url = window.URL.createObjectURL(new Blob([response.data]))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', `approved_${contentId}.jpg`)
            document.body.appendChild(link)
            link.click()
            link.remove()
        } catch (error: any) {
            setMessage(error.response?.data?.detail || 'Download failed')
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="w-6 h-6 text-green-400" />
            case 'rejected':
                return <XCircle className="w-6 h-6 text-red-400" />
            default:
                return <Clock className="w-6 h-6 text-yellow-400" />
        }
    }

    return (
        <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <Upload className="w-8 h-8 text-green-400" />
                    <h1 className="text-3xl font-bold text-white">Upload New Content</h1>
                </div>
                <p className="text-slate-400">Upload AI-generated content, verify consent status, and ensure your creations are ethically sourced.</p>
            </div>

            {/* Message */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg ${message.includes('success') || message.includes('approved')
                    ? 'bg-green-900/30 border border-green-500 text-green-300'
                    : 'bg-red-900/30 border border-red-500 text-red-300'
                    }`}>
                    {message}
                </div>
            )}

            {/* Upload Form */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-8">
                <form onSubmit={handleUpload} className="space-y-6">
                    <div>
                        <label className="block text-white mb-2">Creator ID</label>
                        <input
                            type="text"
                            value={creatorId}
                            onChange={(e) => setCreatorId(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-green-500"
                            placeholder="Enter your creator ID"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-white mb-2">AI-Generated Content</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-green-500"
                            required
                        />
                        <p className="text-slate-400 text-sm mt-2">
                            Upload an image containing faces. The system will detect and match faces with registered identities.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Uploading...' : 'Upload Content'}
                    </button>
                </form>
            </div>

            {/* Upload Result */}
            {uploadResult && (
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
                    <h2 className="text-xl font-semibold text-white mb-4">Upload Result</h2>
                    <div className="space-y-2 text-slate-300">
                        <p><span className="text-slate-400">Content ID:</span> {uploadResult.content_id}</p>
                        <p><span className="text-slate-400">Faces Detected:</span> {uploadResult.faces_detected}</p>
                        <p><span className="text-slate-400">Consent Requests:</span> {uploadResult.consent_requests_created}</p>
                        {uploadResult.matched_identity && (
                            <p><span className="text-slate-400">Matched Identity:</span> {uploadResult.matched_identity.slice(0, 8)}...</p>
                        )}
                        {uploadResult.confidence_score && (
                            <p><span className="text-slate-400">Confidence:</span> {(uploadResult.confidence_score * 100).toFixed(1)}%</p>
                        )}
                    </div>
                    <button
                        onClick={() => checkStatus(uploadResult.content_id)}
                        disabled={checkingStatus}
                        className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
                    >
                        {checkingStatus ? 'Checking...' : 'Check Verification Status'}
                    </button>
                </div>
            )}

            {/* Verification Status */}
            {verificationStatus && (
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                        {getStatusIcon(verificationStatus.status)}
                        <h2 className="text-xl font-semibold text-white">Verification Status</h2>
                    </div>

                    <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Status</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${verificationStatus.status === 'approved'
                                ? 'bg-green-900/30 text-green-300'
                                : verificationStatus.status === 'rejected'
                                    ? 'bg-red-900/30 text-red-300'
                                    : 'bg-yellow-900/30 text-yellow-300'
                                }`}>
                                {verificationStatus.status.toUpperCase()}
                            </span>
                        </div>

                        {verificationStatus.confidence_score && (
                            <div className="flex items-center justify-between">
                                <span className="text-slate-400">Confidence Score</span>
                                <span className="text-white font-semibold">
                                    {(verificationStatus.confidence_score * 100).toFixed(1)}%
                                </span>
                            </div>
                        )}

                        {verificationStatus.consent_token && (
                            <div className="p-4 bg-slate-700 rounded-lg">
                                <span className="text-slate-400 text-sm block mb-1">Consent Token</span>
                                <code className="text-white font-mono text-sm break-all">
                                    {verificationStatus.consent_token}
                                </code>
                            </div>
                        )}

                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Created</span>
                            <span className="text-white text-sm">
                                {new Date(verificationStatus.created_at).toLocaleString()}
                            </span>
                        </div>
                    </div>

                    {verificationStatus.status === 'approved' && (
                        <button
                            onClick={() => handleDownload(verificationStatus.content_id)}
                            className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
                        >
                            <Download className="w-5 h-5" />
                            Download Approved Content
                        </button>
                    )}

                    {verificationStatus.status === 'pending' && (
                        <div className="p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
                            <p className="text-yellow-300 text-sm">
                                Waiting for identity owner approval. Check back later.
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Info Box */}
            <div className="mt-8 bg-slate-800 border border-slate-700 rounded-lg p-6">
                <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                    <div>
                        <h3 className="text-white font-semibold mb-2">How It Works</h3>
                        <ul className="text-slate-400 text-sm space-y-1">
                            <li>1. Upload your AI-generated content containing faces</li>
                            <li>2. Our system detects faces and matches them against registered identities</li>
                            <li>3. Identity owners receive consent requests</li>
                            <li>4. Once approved, you receive a consent token and can download the content</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
