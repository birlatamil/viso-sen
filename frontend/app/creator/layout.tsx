'use client'

import { DashboardSidebar } from '@/components/creator/DashboardSidebar'
import { DashboardHeader } from '@/components/creator/DashboardHeader'

export default function CreatorLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-[#1F6BFF] selection:text-white">
            {/* Sidebar (Desktop) */}
            <DashboardSidebar />

            {/* Main Content Area */}
            <div className="lg:pl-64 flex flex-col min-h-screen">
                <DashboardHeader />

                <main className="flex-1 p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
