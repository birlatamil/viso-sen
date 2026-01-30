'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Shield, User, Upload, CheckCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-c enter gap-3 justify-center mb-6">
            <Shield className="w-12 h-12 text-blue-400" />
            <h1 className="text-5xl font-bold text-white">VISO-SENTINEL</h1>
          </div>
          <p className="text-xl text-slate-300 mb-4">
            AI Consent Verification System
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Identify real human faces inside AI-generated content and enforce consent-based usage.
            Privacy-first architecture with explainable confidence scoring.
          </p>
        </div>

        {/* Dashboard Links */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Link href="/identity-owner">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 hover:border-blue-500 transition-all cursor-pointer group">
              <User className="w-12 h-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-semibold text-white mb-2">Identity Owner</h2>
              <p className="text-slate-400">
                Register your face, view consent requests, and approve or reject content usage.
              </p>
            </div>
          </Link>

          <Link href="/creator">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 hover:border-green-500 transition-all cursor-pointer group">
              <Upload className="w-12 h-12 text-green-400 mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-semibold text-white mb-2">Content Creator</h2>
              <p className="text-slate-400">
                Upload AI-generated content, verify faces, and download only approved content.
              </p>
            </div>
          </Link>
        </div>

        {/* Features */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">Key Features</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <CheckCircle className="w-8 h-8 text-green-400 mb-3" />
              <h4 className="text-lg font-semibold text-white mb-2">High Accuracy</h4>
              <p className="text-slate-400 text-sm">
                InsightFace with RetinaFace for robust face detection and matching
              </p>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <CheckCircle className="w-8 h-8 text-blue-400 mb-3" />
              <h4 className="text-lg font-semibold text-white mb-2">Privacy First</h4>
              <p className="text-slate-400 text-sm">
                Only face embeddings stored, no raw images. Human-in-the-loop approval.
              </p>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <CheckCircle className="w-8 h-8 text-purple-400 mb-3" />
              <h4 className="text-lg font-semibold text-white mb-2">API Ready</h4>
              <p className="text-slate-400 text-sm">
                RESTful APIs ready for platform integration and scaling
              </p>
            </div>
          </div>
        </div>

        {/* Pitch Line */}
        <div className="mt-16 text-center">
          <p className="text-slate-300 italic max-w-2xl mx-auto">
            "Our architecture is API-first and decentralized-ready, but today we focus on proving consent enforcement works."
          </p>
        </div>
      </div>
    </div>
  )
}

