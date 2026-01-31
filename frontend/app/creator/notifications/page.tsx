'use client'

import { CheckCircle, XCircle, Clock, MessageSquare, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Mock Consent Replies
const CONSENT_REPLIES = [
    { id: 1, user: 'Alice M.', content: 'Cyberpunk Portrait 001', status: 'approved', time: '2 hours ago', read: false },
    { id: 2, user: 'Robert K.', content: 'Neon City Crowd', status: 'approved', time: '1 day ago', read: true },
    { id: 3, user: 'Sarah J.', content: 'Abstract Face Concept', status: 'rejected', reason: 'Identity mismatch', time: '3 days ago', read: true },
    { id: 4, user: 'Michael B.', content: 'Fashion Week AI', status: 'pending', time: '5 hours ago', read: true },
]

export default function CreatorNotificationsPage() {
    const router = useRouter()

    return (
        <div className="max-w-4xl mx-auto">
            <button
                onClick={() => router.back()}
                className="flex items-center text-neutral-400 hover:text-white mb-6 transition-colors group"
            >
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back
            </button>

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Notifications</h1>
                    <p className="text-neutral-400 text-sm">Recent consent replies from identity owners.</p>
                </div>
                <button className="text-sm text-[#1F6BFF] hover:text-blue-400">
                    Mark all as read
                </button>
            </div>

            <div className="space-y-4">
                {CONSENT_REPLIES.map((item) => (
                    <div
                        key={item.id}
                        className={`flex gap-4 p-5 rounded-xl border transition-colors ${!item.read
                                ? 'bg-neutral-900/80 border-[#1F6BFF]/30 shadow-[0_0_15px_rgba(31,107,255,0.05)]'
                                : 'bg-neutral-900/30 border-white/5'
                            }`}
                    >
                        {/* Icon Status */}
                        <div className={`mt-1 p-2 rounded-full h-fit flex-shrink-0 ${item.status === 'approved' ? 'bg-green-500/10 text-green-400' :
                                item.status === 'rejected' ? 'bg-red-500/10 text-red-400' :
                                    'bg-yellow-500/10 text-yellow-400'
                            }`}>
                            {item.status === 'approved' ? <CheckCircle className="h-5 w-5" /> :
                                item.status === 'rejected' ? <XCircle className="h-5 w-5" /> :
                                    <Clock className="h-5 w-5" />}
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={`font-medium text-lg ${!item.read ? 'text-white' : 'text-neutral-300'}`}>
                                    {item.user} <span className="text-neutral-500 text-sm font-normal">replied to</span> {item.content}
                                </h3>
                                <span className="text-xs text-neutral-500 whitespace-nowrap ml-2">{item.time}</span>
                            </div>

                            <div className="flex items-center gap-2 mt-1">
                                <span className={`text-sm font-medium px-2 py-0.5 rounded border capitalize ${item.status === 'approved' ? 'bg-green-900/30 border-green-500/30 text-green-300' :
                                        item.status === 'rejected' ? 'bg-red-900/30 border-red-500/30 text-red-300' :
                                            'bg-yellow-900/30 border-yellow-500/30 text-yellow-300'
                                    }`}>
                                    {item.status}
                                </span>
                                {item.status === 'rejected' && item.reason && (
                                    <span className="text-sm text-neutral-400">• Reason: {item.reason}</span>
                                )}
                            </div>
                        </div>

                        {!item.read && (
                            <div className="self-center">
                                <div className="h-2.5 w-2.5 bg-[#1F6BFF] rounded-full ring-2 ring-black shadow-[0_0_10px_#1F6BFF]"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
