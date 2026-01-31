'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings } from 'lucide-react'

export function Navbar() {
    const pathname = usePathname()

    return (
        <>
            {/* Brand Logo - Fixed Top Left */}
            <div className="fixed top-6 left-6 z-50">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tight text-white drop-shadow-md">
                        Viso Sentinel
                    </span>
                </Link>
            </div>

            {/* Navigation Pill - Fixed Top Center */}
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-neutral-900/80 backdrop-blur-md border border-white/10 rounded-full px-2 py-1.5 shadow-xl shadow-black/20">

                {/* Home - Active Pill Style */}
                <Link
                    href="/"
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${pathname === '/'
                        ? 'bg-[#1F6BFF] text-white shadow-lg shadow-blue-900/20'
                        : 'text-neutral-400 hover:text-white'
                        }`}
                >
                    Home
                </Link>

                {/* FAQs */}
                <Link
                    href="/#faqs"
                    className="px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                    FAQs
                </Link>

                {/* Live Insights */}
                <Link
                    href="/#live-insights"
                    className="px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                    Live Insights
                </Link>

                {/* Settings Icon */}
                <button className="p-2 ml-1 text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
                    <Settings className="w-5 h-5" />
                </button>

            </nav>
        </>
    )
}
