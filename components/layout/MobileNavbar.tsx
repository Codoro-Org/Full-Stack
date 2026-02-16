'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MobileNavbarProps {
    className?: string;
}

export function MobileNavbar({ className }: MobileNavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className={cn("h-16 border-b bg-white dark:bg-gray-900 flex items-center px-4 justify-between sticky top-0 z-50", className)}>
            <Link href="/dashboard" className="flex items-center space-x-2">
                <span className="text-2xl font-extrabold text-[#58cc02] tracking-tight">
                    Codoro
                </span>
            </Link>

            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X /> : <Menu />}
            </Button>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 md:hidden" onClick={() => setIsOpen(false)}>
                    <div className="absolute left-0 top-0 h-full w-64 bg-white dark:bg-gray-900 p-0 shadow-xl overflow-hidden" onClick={e => e.stopPropagation()}>
                        <Sidebar className="w-full h-full border-none flex" />
                    </div>
                </div>
            )}
        </header>
    );
}
