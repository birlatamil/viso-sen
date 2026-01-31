'use client'

import { User, Lock, Bell, Moon, Smartphone, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CreatorSettingsPage() {
    const router = useRouter()

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
                <p className="text-neutral-400 text-sm">Manage your profile, preferences, and account security.</p>
            </div>

            <div className="space-y-8">
                {/* Profile Section */}
                <section className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                        <User className="h-5 w-5 text-[#1F6BFF]" />
                        <h2 className="font-semibold text-white">Profile Information</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-neutral-400">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue="Content Creator"
                                    className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#1F6BFF] focus:ring-1 focus:ring-[#1F6BFF]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-neutral-400">Email Address</label>
                                <input
                                    type="email"
                                    defaultValue="creator@example.com"
                                    className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#1F6BFF] focus:ring-1 focus:ring-[#1F6BFF]"
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-medium text-sm">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </section>

                {/* Preferences Section */}
                <section className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                        <Smartphone className="h-5 w-5 text-purple-400" />
                        <h2 className="font-semibold text-white">App Preferences</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between py-2">
                            <div>
                                <h3 className="text-white font-medium">Dark Mode</h3>
                                <p className="text-sm text-neutral-500">Enable dark theme for the interface.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-neutral-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F6BFF]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F6BFF]"></div>
                            </label>
                        </div>

                        <div className="flex items-center justify-between py-2 border-t border-white/5">
                            <div>
                                <h3 className="text-white font-medium">Auto-play Videos</h3>
                                <p className="text-sm text-neutral-500">Automatically play video previews in the dashboard.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-neutral-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F6BFF]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F6BFF]"></div>
                            </label>
                        </div>
                    </div>
                </section>

                {/* Security Section */}
                <section className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                        <Lock className="h-5 w-5 text-green-400" />
                        <h2 className="font-semibold text-white">Privacy & Security</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <button className="text-left w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors group">
                            <div>
                                <h3 className="text-white font-medium group-hover:text-[#1F6BFF] transition-colors">Change Password</h3>
                                <p className="text-sm text-neutral-500">Update your account password.</p>
                            </div>
                            <div className="text-neutral-500">→</div>
                        </button>

                        <button className="text-left w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors group">
                            <div>
                                <h3 className="text-white font-medium group-hover:text-[#1F6BFF] transition-colors">Two-Factor Authentication</h3>
                                <p className="text-sm text-neutral-500">Add an extra layer of security to your account.</p>
                            </div>
                            <div className="text-neutral-500">→</div>
                        </button>
                    </div>
                </section>
                {/* Account Actions */}
                <section className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden mb-12">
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
            </div>
        </div>
    )
}
