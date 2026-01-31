'use client'

import { Chrome, FileText } from 'lucide-react'

export function OAuthButtons() {
    return (
        <div className="space-y-3">
            <button className="w-full bg-transparent border border-white/10 hover:border-white/30 hover:bg-white/5 text-white font-medium rounded-lg px-4 py-3 flex items-center justify-center gap-3 transition-all group">
                <FileText className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                <span>Sign in with DigiLocker</span>
            </button>

            <button className="w-full bg-transparent border border-white/10 hover:border-white/30 hover:bg-white/5 text-white font-medium rounded-lg px-4 py-3 flex items-center justify-center gap-3 transition-all group">
                <Chrome className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                <span>Sign in with Google</span>
            </button>
        </div>
    )
}
