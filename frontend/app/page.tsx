'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Shield, User, Upload, CheckCircle, HelpCircle, ChevronDown, ChevronUp, Activity, ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { HeroSection } from '@/components/hero/HeroSection'
import { FadeIn } from '@/components/ui/FadeIn'

const faqCategories = [
  {
    id: 'general',
    title: 'General & Privacy',
    questions: [
      {
        q: "What is Viso Sentinel?",
        a: "Viso Sentinel is a consent verification system designed for the Age of AI."
      },
      {
        q: "Is my data secure?",
        a: "Yes. We use a privacy-first architecture where your actual photos are never stored. Only mathematical embeddings are kept."
      },
      {
        q: "Who is this platform for?",
        a: "Identity Owners protecting their likeness and Content Creators ensuring ethical sourcing."
      }
    ]
  },
  {
    id: 'owners',
    title: 'Identity Owners',
    questions: [
      {
        q: "How do I register my face?",
        a: "Create an account on the Identity Owner dashboard and upload a clear selfie. You are protected immediately."
      },
      {
        q: "What happens when I reject consent?",
        a: "The content creator receives a rejection notification and is blocked from verifying that content."
      }
    ]
  },
  {
    id: 'creators',
    title: 'Content Creators',
    questions: [
      {
        q: "How do I verify generated content?",
        a: "Upload your AI-generated image. We scan for faces and check against our registry for consent."
      },
      {
        q: "What if a face is not registered?",
        a: "If a detected face is not in our registry, we cannot verify consent."
      }
    ]
  }
]

export default function Home() {
  const [openCategory, setOpenCategory] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#1F6BFF] selection:text-white">
      <Navbar />
      <HeroSection />

      <div className="container mx-auto px-4 py-24 relative z-10">



        {/* Features - How It Works */}
        <div id="how-it-works" className="max-w-6xl mx-auto mb-32">
          <h3 className="text-4xl font-bold text-white mb-16 text-center">Core Infrastructure</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#1F6BFF]/30 transition-colors">
              <div className="w-12 h-12 bg-[#1F6BFF]/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-[#1F6BFF]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">High Accuracy</h4>
              <p className="text-neutral-400 leading-relaxed">
                InsightFace & RetinaFace integration ensures enterprise-grade detection with minimal false positives.
              </p>
            </div>
            <div className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#1F6BFF]/30 transition-colors">
              <div className="w-12 h-12 bg-[#1F6BFF]/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-[#1F6BFF]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Privacy First</h4>
              <p className="text-neutral-400 leading-relaxed">
                Zero-knowledge architecture. We store only mathematical embeddings, never your raw biometric data.
              </p>
            </div>
            <div className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#1F6BFF]/30 transition-colors">
              <div className="w-12 h-12 bg-[#1F6BFF]/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-[#1F6BFF]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">API Ready</h4>
              <p className="text-neutral-400 leading-relaxed">
                Decentralized-ready endpoints designed for platform integration and scale.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div id="faqs" className="max-w-3xl mx-auto mb-32">
          <div className="flex items-center justify-center gap-4 mb-12">
            <HelpCircle className="w-8 h-8 text-[#1F6BFF]" />
            <h3 className="text-4xl font-bold text-white">FAQs & Help</h3>
          </div>

          <div className="space-y-4">
            {faqCategories.map((category) => (
              <div
                key={category.id}
                className="bg-neutral-900/30 border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}
                  className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors text-left"
                >
                  <span className="text-lg font-semibold text-white">{category.title}</span>
                  {openCategory === category.id ? (
                    <ChevronUp className="w-6 h-6 text-neutral-400" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-neutral-400" />
                  )}
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${openCategory === category.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="p-6 pt-0 space-y-6">
                    {category.questions.map((qa, idx) => (
                      <div key={idx} className="border-t border-white/5 pt-6 first:border-0 first:pt-0">
                        <div className="flex gap-3 mb-2">
                          <span className="text-[#1F6BFF] font-bold mt-1">Q.</span>
                          <h4 className="text-white font-medium">{qa.q}</h4>
                        </div>
                        <p className="text-neutral-400 leading-relaxed pl-7 text-sm">
                          {qa.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Insights Section */}
        <div id="live-insights" className="max-w-6xl mx-auto mb-32">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="relative">
                <div className="absolute inset-0 bg-[#1F6BFF] blur-xl opacity-20 animate-pulse" />
                <Activity className="w-8 h-8 text-[#1F6BFF] relative z-10" />
              </div>
              <h3 className="text-4xl font-bold text-white">Live Insights</h3>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            <FadeIn delay={0.1}>
              <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <h4 className="text-neutral-400 text-sm font-medium uppercase tracking-wider mb-2">Faces Protected</h4>
                <div className="text-5xl font-bold text-white mb-2">24,892</div>
                <div className="text-green-500 text-sm flex items-center gap-1">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>+12% this week</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <h4 className="text-neutral-400 text-sm font-medium uppercase tracking-wider mb-2">Verifications Today</h4>
                <div className="text-5xl font-bold text-white mb-2">1,054</div>
                <div className="text-[#1F6BFF] text-sm flex items-center gap-1">
                  <Activity className="w-4 h-4" />
                  <span>Active now</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <h4 className="text-neutral-400 text-sm font-medium uppercase tracking-wider mb-2">Global Consent Rate</h4>
                <div className="text-5xl font-bold text-white mb-2">98.2%</div>
                <div className="text-neutral-500 text-sm">
                  Trust infrastructure verified
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Visual Graph Representation */}
          <FadeIn delay={0.4} className="mt-6">
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-1 h-64 relative overflow-hidden flex items-end justify-between gap-1">
              {/* Decorative Bars */}
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="w-full bg-[#1F6BFF]/20 hover:bg-[#1F6BFF]/60 transition-colors rounded-t-sm"
                  style={{ height: `${Math.random() * 80 + 20}%` }}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
            </div>
            <p className="text-center text-neutral-500 text-xs mt-4 uppercase tracking-widest">Real-time Privacy Verification Stream</p>
          </FadeIn>
        </div>

        {/* Footer / Quote */}
        <div className="text-center pb-12 border-t border-white/10 pt-16">
          <p className="text-neutral-500 italic max-w-2xl mx-auto font-light">
            "Our mission is to build the consent layer for the generative web."
          </p>
        </div>

      </div>
    </div>
  )
}
