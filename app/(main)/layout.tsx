'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNavbar } from '@/components/layout/MobileNavbar'; // We will create this
import { TopStatsBar } from '@/components/layout/TopStatsBar'; // We will create this

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
            {/* Desktop Sidebar - Fixed Width */}
            <Sidebar className="hidden md:flex w-64 lg:w-72 border-r" />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col md:pl-64 lg:pl-72 min-h-screen">

                {/* Mobile Header (Visible only on small screens) */}
                <MobileNavbar className="md:hidden" />

                {/* Top Stats Bar (Coins, Streak, XP) - Now separate from Nav */}
                <div className="sticky top-0 z-30 bg-gray-50/90 dark:bg-gray-950/90 backdrop-blur-sm px-4 py-4 md:px-8 border-b border-transparent">
                    {/* This TopStatsBar will float on the right mostly */}
                    <TopStatsBar />
                </div>

                <main className="flex-1 px-4 pb-24 md:px-8 md:pb-8 max-w-6xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
