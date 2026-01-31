'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FadeInProps {
    children: ReactNode
    delay?: number
    className?: string
    direction?: 'up' | 'down' | 'left' | 'right'
}

export function FadeIn({
    children,
    delay = 0,
    className = "",
    direction = 'up'
}: FadeInProps) {
    const directionOffset = {
        up: 40,
        down: -40,
        left: 40,
        right: -40
    }

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: direction === 'up' || direction === 'down' ? directionOffset[direction] : 0,
                x: direction === 'left' || direction === 'right' ? directionOffset[direction] : 0
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                x: 0
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 0.7,
                delay: delay,
                ease: [0.21, 0.47, 0.32, 0.98] // Smooth ease-out
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
