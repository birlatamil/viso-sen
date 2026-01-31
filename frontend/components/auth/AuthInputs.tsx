'use client'

interface AuthInputsProps {
    role: 'creator' | 'user'
    setRole: (role: 'creator' | 'user') => void
    name: string
    setName: (name: string) => void
    email: string
    setEmail: (email: string) => void
    password?: string
    setPassword?: (password: string) => void
}

export function AuthInputs({ role, setRole, name, setName, email, setEmail, password = '', setPassword = () => { } }: AuthInputsProps) {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-neutral-400 ml-1">
                    Full Name
                </label>
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-neutral-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#1F6BFF]/50 focus:ring-1 focus:ring-[#1F6BFF]/50 transition-all"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-neutral-400 ml-1">
                    Email Address
                </label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-neutral-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#1F6BFF]/50 focus:ring-1 focus:ring-[#1F6BFF]/50 transition-all"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-neutral-400 ml-1">
                    Password
                </label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-neutral-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#1F6BFF]/50 focus:ring-1 focus:ring-[#1F6BFF]/50 transition-all"
                />
            </div>

            <div className="pt-2">
                <label className="text-sm font-medium text-neutral-400 ml-1 block mb-3">
                    Continue as
                </label>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => setRole('creator')}
                        className={`flex items-center justify-center px-4 py-3 rounded-lg border transition-all duration-300 ${role === 'creator'
                            ? 'bg-[#1F6BFF]/10 border-[#1F6BFF] text-white shadow-[0_0_15px_rgba(31,107,255,0.3)]'
                            : 'bg-transparent border-white/10 text-neutral-400 hover:border-white/30 hover:text-white'
                            }`}
                    >
                        Creator
                    </button>
                    <button
                        onClick={() => setRole('user')}
                        className={`flex items-center justify-center px-4 py-3 rounded-lg border transition-all duration-300 ${role === 'user'
                            ? 'bg-[#1F6BFF]/10 border-[#1F6BFF] text-white shadow-[0_0_15px_rgba(31,107,255,0.3)]'
                            : 'bg-transparent border-white/10 text-neutral-400 hover:border-white/30 hover:text-white'
                            }`}
                    >
                        User
                    </button>
                </div>
            </div>
        </div>
    )
}
