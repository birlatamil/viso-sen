'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, Search, Filter, MoreVertical, FileImage, Calendar, CheckCircle, Clock, User, LogOut, Lock, Smartphone, ArrowLeft } from 'lucide-react'
import { UploadForm } from '@/components/creator/UploadForm'

// Mock Data
const MOCK_UPLOADS = [
  { id: '1', title: 'Cyberpunk Portrait 001', date: '2 mins ago', status: 'pending', thumbnail: '/api/placeholder/400/300', confidence: '98.5%' },
  { id: '2', title: 'Neon City Crowd', date: '2 days ago', status: 'approved', thumbnail: '/api/placeholder/400/300', confidence: '99.2%' },
  { id: '3', title: 'Abstract Face Concept', date: '1 week ago', status: 'rejected', thumbnail: '/api/placeholder/400/300', confidence: '45.0%' },
  { id: '4', title: 'Fashion Week AI Gen', date: '2 weeks ago', status: 'approved', thumbnail: '/api/placeholder/400/300', confidence: '97.8%' },
  { id: '5', title: 'Corporate Headshot V2', date: '3 weeks ago', status: 'approved', thumbnail: '/api/placeholder/400/300', confidence: '99.9%' },
]

export default function MyApproachPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'history' | 'settings'>('history')
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [filter, setFilter] = useState('all')

  const filteredUploads = MOCK_UPLOADS.filter(item =>
    filter === 'all' ? true : item.status === filter
  )

  return (
    <div className="max-w-7xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center text-neutral-400 hover:text-white mb-6 transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">My Approach</h1>
          <p className="text-neutral-400 text-sm">Manage your content history and account preferences.</p>
        </div>

        {activeTab === 'history' && (
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#1F6BFF] hover:bg-blue-600 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20"
          >
            <Upload className="h-4 w-4" />
            New Upload
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10 mb-8">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('history')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'history'
                ? 'border-[#1F6BFF] text-[#1F6BFF]'
                : 'border-transparent text-neutral-400 hover:text-white hover:border-white/30'
              }`}
          >
            History
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'settings'
                ? 'border-[#1F6BFF] text-[#1F6BFF]'
                : 'border-transparent text-neutral-400 hover:text-white hover:border-white/30'
              }`}
          >
            Settings
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[60vh]">
        {activeTab === 'history' ? (
          /* HISTORY TAB */
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex bg-neutral-900/50 p-1 rounded-lg border border-white/10 w-fit">
                {['all', 'approved', 'pending', 'rejected'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${filter === status
                        ? 'bg-neutral-800 text-white shadow-sm'
                        : 'text-neutral-400 hover:text-white'
                      }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-left">
              {filteredUploads.map((item) => (
                <div key={item.id} className="group bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden hover:border-[#1F6BFF]/30 transition-all">
                  <div className="h-48 bg-neutral-800 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-neutral-600">
                      <FileImage className="h-12 w-12 opacity-50" />
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${item.status === 'approved' ? 'bg-green-900/80 border-green-500/50 text-green-300' :
                          item.status === 'rejected' ? 'bg-red-900/80 border-red-500/50 text-red-300' :
                            'bg-yellow-900/80 border-yellow-500/50 text-yellow-300'
                        }`}>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-white truncate pr-2">{item.title}</h3>
                      <button className="text-neutral-500 hover:text-white">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-neutral-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </div>
                      {item.status === 'approved' && (
                        <div className="flex items-center gap-1 text-green-400">
                          <CheckCircle className="h-3 w-3" />
                          {item.confidence} match
                        </div>
                      )}
                    </div>

                    <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.status === 'approved' ? 'bg-green-500 w-full' :
                          item.status === 'rejected' ? 'bg-red-500 w-full' :
                            'bg-yellow-500 w-3/4 animate-pulse'
                        }`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* SETTINGS TAB */
          <div className="max-w-3xl">
            {/* Account Actions */}
            <section className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden mb-8">
              <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-400" />
                <h2 className="font-semibold text-white">Account Actions</h2>
              </div>
              <div className="p-6 space-y-4">
                <button
                  onClick={() => router.push('/auth')}
                  className="w-full flex items-center justify-between p-4 rounded-lg border border-white/10 hover:bg-white/5 transition-colors group"
                >
                  <div className="text-left">
                    <h3 className="text-white font-medium group-hover:text-[#1F6BFF] transition-colors">Switch Profile</h3>
                    <p className="text-sm text-neutral-500">Switch between Identity Owner and Creator profiles.</p>
                  </div>
                  <div className="px-3 py-1 bg-[#1F6BFF]/10 text-[#1F6BFF] text-xs font-semibold rounded-full border border-[#1F6BFF]/20">
                    Switch
                  </div>
                </button>

                <button
                  onClick={() => router.push('/auth')}
                  className="w-full flex items-center justify-center gap-2 p-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]"
                >
                  <LogOut className="h-5 w-5" />
                  Log Out Securely
                </button>
              </div>
            </section>

            {/* Other Settings (Collapsed view or condensed) */}
            <section className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                <Lock className="h-5 w-5 text-green-400" />
                <h2 className="font-semibold text-white">Security & Preferences</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <div>
                    <h3 className="text-white font-medium">Dark Mode</h3>
                    <p className="text-sm text-neutral-500">Enable dark theme for the interface.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-neutral-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F6BFF]/30 rounded-full peer peer-checked:bg-[#1F6BFF] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
                <button className="w-full text-left py-2 hover:text-[#1F6BFF] transition-colors text-sm text-neutral-300">
                  Change Password →
                </button>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Upload Modal Overlay */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsUploadModalOpen(false)} />
          <div className="relative bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6">
            <button
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              Close
            </button>
            <UploadForm />
          </div>
        </div>
      )}
    </div>
  )
}
