'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const words = ["Detected", "Protected", "Controlled", "Verified"]
const finalHeadline = "Your face. Your choice."

export function AnimatedHeadline() {
    const [index, setIndex] = useState(0)
    const [showFinal, setShowFinal] = useState(false)

    useEffect(() => {
        if (index >= words.length) {
            const timer = setTimeout(() => setShowFinal(true), 1000)
            return () => clearTimeout(timer)
        }

        const timer = setTimeout(() => {
            setIndex((prev) => prev + 1)
        }, 1500)

        return () => clearTimeout(timer)
    }, [index])

    return (
        <div className="h-[80px] flex items-center justify-center overflow-hidden mb-6">
            <AnimatePresence mode="wait">
                {!showFinal ? (
                    <motion.span
                        key={index < words.length ? words[index] : 'wait'}
                        initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
                        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                        exit={{ y: -40, opacity: 0, filter: 'blur(10px)' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Spring-like feel but smooth
                        className="text-5xl md:text-7xl font-bold text-white tracking-tight"
                    >
                        {index < words.length ? words[index] : words[words.length - 1]}
                    </motion.span>
                ) : (
                    <motion.span
                        key="final"
                        initial={{ scale: 0.9, opacity: 0, filter: 'blur(10px)' }}
                        animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="text-5xl md:text-7xl font-bold text-white tracking-tight"
                    >
                        {finalHeadline}
                    </motion.span>
                )}
            </AnimatePresence>
        </div>
    )
}
