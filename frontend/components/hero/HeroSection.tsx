'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { LightRays } from './LightRays'
import { AnimatedHeadline } from './AnimatedHeadline'

export function HeroSection() {
    return (
        <section className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden pt-20">
            <LightRays />

            {/* Abstract UI Overlay - Privacy Mask Concept */}
            <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-30">
                <div className="w-[60vw] h-[60vh] border border-[#1F6BFF]/20 rounded-[3rem] relative">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#1F6BFF]" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#1F6BFF]" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#1F6BFF]" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#1F6BFF]" />
                </div>
            </div>

            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                {/* Animated Main Headline */}
                <AnimatedHeadline />

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 4.5, duration: 1 }} // Wait for headline animation
                    className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
                >
                    Viso Sentinel detects faces in real time, verifies <span className="text-[#1F6BFF]">consent</span> before any use,
                    and automatically masks non-approved identities — ensuring <span className="text-[#1F6BFF]">biometric privacy</span> by default.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 5, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    {/* Primary CTA */}
                    <Link href="/auth">
                        <button className="group relative px-8 py-4 bg-[#1F6BFF] text-white font-semibold rounded-lg overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(31,107,255,0.5)]">
                            <span className="relative z-10">Protect an Image</span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>
                    </Link>


                </motion.div>

                {/* Keywords */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 5.5, duration: 1 }}
                    className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs md:text-sm text-[#1F6BFF] tracking-wider uppercase opacity-80"
                >
                    <span>Ethical AI</span>
                    <span>•</span>
                    <span>Privacy by Design</span>
                    <span>•</span>
                    <span>Opt-In Identity</span>
                    <span>•</span>
                    <span>Trust Infrastructure</span>
                </motion.div>
            </div>
        </section>
    )
}
