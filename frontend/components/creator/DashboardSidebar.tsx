'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutGrid, Bell } from 'lucide-react'

const navigation = [
    { name: 'My Approach', href: '/creator', icon: LayoutGrid },
    { name: 'Notifications', href: '/creator/notifications', icon: Bell },
]

export function DashboardSidebar() {
    const pathname = usePathname()

    return (
        <div className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 bg-black border-r border-white/10">
            {/* Logo */}
            <div className="flex items-center h-16 px-6 border-b border-white/10">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tight text-white">
                        Viso Sentinel
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col p-4 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                                ? 'bg-[#1F6BFF]/10 text-[#1F6BFF]'
                                : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon
                                className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? 'text-[#1F6BFF]' : 'text-neutral-500 group-hover:text-white'
                                    }`}
                            />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            {/* User Profile Summary (Bottom) */}
            <div className="p-4 border-t border-white/10">
                <div className="flex items-center">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-[#1F6BFF] to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                        CC
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-white">Content Creator</p>
                        <p className="text-xs text-neutral-500">creator@example.com</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
