'use client'

import { LightRays } from '@/components/hero/LightRays'
import { AuthCard } from '@/components/auth/AuthCard'
import Link from 'next/link'

export default function AuthPage() {
    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-[#1F6BFF] selection:text-white">
            {/* Background with lower opacity */}
            <div className="opacity-50">
                <LightRays />
            </div>

            {/* Brand Top Left */}
            <div className="absolute top-8 left-8 z-50">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tight text-white/50 hover:text-white transition-colors">
                        Viso Sentinel
                    </span>
                </Link>
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full flex justify-center">
                <AuthCard />
            </div>
        </div>
    )
}
