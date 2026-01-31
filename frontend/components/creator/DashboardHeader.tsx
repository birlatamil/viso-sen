'use client'

import { Bell, Search, User, LogOut, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function DashboardHeader() {
    const router = useRouter()
    const [showProfileMenu, setShowProfileMenu] = useState(false)
    const [isDarkMode, setIsDarkMode] = useState(true)

    const handleLogout = () => {
        router.push('/auth')
    }

    const handleSwitchUser = () => {
        router.push('/auth')
    }

    return (
        <header className="h-16 border-b border-white/10 bg-black/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-neutral-500" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-white/10 rounded-lg leading-5 bg-neutral-900/50 text-neutral-300 placeholder-neutral-500 focus:outline-none focus:bg-black focus:border-[#1F6BFF]/50 focus:ring-1 focus:ring-[#1F6BFF]/50 sm:text-sm transition-colors"
                        placeholder="Search content..."
                    />
                </div>
            </div>

            {/* Right Section */}
            <div className="ml-4 flex items-center gap-4">
                {/* Theme Toggle */}
                <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                >
                    {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </button>

                {/* Notifications */}
                <button className="relative p-2 text-neutral-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-[#1F6BFF] rounded-full ring-2 ring-black"></span>
                </button>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                    >
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#1F6BFF] to-purple-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-black">
                            CC
                        </div>
                    </button>

                    {/* Menu */}
                    {showProfileMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-neutral-900 border border-white/10 rounded-lg shadow-xl py-1 z-50">
                            <div className="px-4 py-2 border-b border-white/5">
                                <p className="text-sm text-white font-medium">Content Creator</p>
                                <p className="text-xs text-neutral-500 truncate">creator@example.com</p>
                            </div>

                            <button
                                onClick={handleSwitchUser}
                                className="w-full text-left px-4 py-2 text-sm text-neutral-300 hover:bg-white/5 hover:text-white flex items-center gap-2"
                            >
                                <User className="h-4 w-4" />
                                Switch User
                            </button>

                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 hover:text-red-300 flex items-center gap-2"
                            >
                                <LogOut className="h-4 w-4" />
                                Log Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}
