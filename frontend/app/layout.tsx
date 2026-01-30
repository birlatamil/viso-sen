import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FaceGuard - AI Consent Verification',
  description: 'Identify real human faces in AI-generated content and enforce consent',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

