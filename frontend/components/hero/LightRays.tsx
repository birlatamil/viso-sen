'use client'

import React, { useEffect, useRef } from 'react'

interface LightRaysProps {
    colors?: string[]
    speed?: number
    rayWidth?: number
    rayCount?: number
}

export function LightRays({
    colors = ['#1F6BFF', '#FFFFFF'],
    speed = 0.05,
    rayWidth = 20,
    rayCount = 40,
}: LightRaysProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let rays: { x: number; width: number; speed: number; alpha: number; maxAlpha: number }[] = []
        let animationFrameId: number
        let width = window.innerWidth
        let height = window.innerHeight

        const init = () => {
            canvas.width = width
            canvas.height = height
            rays = []

            for (let i = 0; i < rayCount; i++) {
                rays.push({
                    x: Math.random() * width,
                    width: Math.random() * rayWidth + 10,
                    speed: Math.random() * speed + 0.02,
                    alpha: 0,
                    maxAlpha: Math.random() * 0.2 + 0.1,
                })
            }
        }

        const draw = () => {
            ctx.clearRect(0, 0, width, height)

            // Top ambient glow
            const gradient = ctx.createRadialGradient(width / 2, 0, 0, width / 2, 0, width)
            gradient.addColorStop(0, 'rgba(31, 107, 255, 0.2)')
            gradient.addColorStop(1, 'transparent')
            ctx.globalCompositeOperation = 'screen'
            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, width, height)

            // Rays
            rays.forEach((ray) => {
                // Update ray opacity (pulsing)
                ray.alpha += ray.speed
                const currentAlpha = Math.abs(Math.sin(ray.alpha)) * ray.maxAlpha

                ctx.save()
                ctx.translate(ray.x, 0)
                ctx.rotate((ray.x - width / 2) * 0.0002) // Slight angle based on position

                // Create ray gradient
                const rayGrad = ctx.createLinearGradient(0, 0, 0, height)
                rayGrad.addColorStop(0, `rgba(255, 255, 255, ${currentAlpha * 0.5})`)
                rayGrad.addColorStop(0.4, `rgba(31, 107, 255, ${currentAlpha})`)
                rayGrad.addColorStop(1, 'transparent')

                ctx.fillStyle = rayGrad
                ctx.fillRect(-ray.width / 2, 0, ray.width, height * 1.5)

                ctx.restore()
            })

            animationFrameId = requestAnimationFrame(draw)
        }

        const handleResize = () => {
            width = window.innerWidth
            height = window.innerHeight
            init()
        }

        window.addEventListener('resize', handleResize)
        init()
        draw()

        return () => {
            window.removeEventListener('resize', handleResize)
            cancelAnimationFrame(animationFrameId)
        }
    }, [colors, speed, rayWidth, rayCount])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-0"
            style={{ opacity: 0.8 }}
        />
    )
}
