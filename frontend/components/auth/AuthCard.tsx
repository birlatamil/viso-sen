'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { AuthInputs } from './AuthInputs'
import { OAuthButtons } from './OAuthButtons'

export function AuthCard() {
    const router = useRouter()
    const [role, setRole] = useState<'creator' | 'user'>('user')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleContinue = () => {
        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('Please fill in all fields')
            return
        }

        // Mock authentication success
        if (role === 'creator') {
            router.push('/creator')
        } else {
            router.push('/identity-owner')
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 relative overflow-hidden"
        >
            {/* Top Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-1 bg-[#1F6BFF] blur-[50px] opacity-40" />

            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-3">Verify Your Identity</h1>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-xs mx-auto">
                    Access privacy controls and protect biometric data with consent-based authentication.
                </p>
            </div>

            <div className="space-y-8">
                <div className="space-y-2">
                    <AuthInputs
                        role={role}
                        setRole={setRole}
                        name={name}
                        setName={setName}
                        email={email}
                        setEmail={setEmail}
                        password={password}
                        setPassword={setPassword}
                    />
                    {error && (
                        <p className="text-red-500 text-xs pl-1">{error}</p>
                    )}
                </div>

                <button
                    onClick={handleContinue}
                    className="w-full bg-[#1F6BFF] hover:bg-blue-600 text-white font-semibold rounded-lg py-3.5 transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40"
                >
                    Continue Securely
                </button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-black/40 text-neutral-500">or sign in with</span>
                    </div>
                </div>

                <OAuthButtons />
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <p className="text-xs text-neutral-600 max-w-xs mx-auto">
                    Viso Sentinel never stores biometric data. Authentication is used only for consent verification.
                </p>
            </div>
        </motion.div>
    )
}
