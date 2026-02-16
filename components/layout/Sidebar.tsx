'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { tr } from '@/lib/tr';
import { Trophy, Flame, LogOut, Home, BookOpen, User, Users, ShoppingBag, Code2, Menu, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
    className?: string;
}

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const navItems = [
        { href: '/dashboard', label: tr.common.home, icon: Home },
        { href: '/kurslar', label: tr.courses.title, icon: BookOpen },
        { href: '/daily-quests', label: 'Quests', icon: Code2 },
        { href: '/leaderboard', label: tr.leaderboard?.title || 'Leaderboard', icon: Trophy },
        { href: '/dukkan', label: tr.shop.title, icon: ShoppingBag },
        { href: '/profil', label: tr.profile.title, icon: User },
        { href: '/parents', label: tr.parent.title, icon: Users },
        { href: '/ayarlar', label: 'Ayarlar', icon: Settings },
    ];

    return (
        <div className={cn("flex flex-col h-screen border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 w-64 fixed left-0 top-0 z-40", className)}>
            {/* Logo Area */}
            <div className="p-6">
                <Link href="/dashboard" className="flex items-center space-x-2">
                    <span className="text-3xl font-extrabold text-[#58cc02] tracking-tight">
                        Codoro
                    </span>
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center px-4 py-3 rounded-xl transition-all duration-200 group border-2 border-transparent",
                                isActive
                                    ? "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400"
                                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                            )}
                        >
                            <item.icon
                                size={24}
                                className={cn("mr-4 transition-colors", isActive ? "fill-current" : "")}
                                strokeWidth={isActive ? 2.5 : 2}
                            />
                            <span className={cn("font-bold text-sm uppercase tracking-wide", isActive ? "text-indigo-600 dark:text-indigo-300" : "")}>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom/User Area */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                    onClick={() => logout()}
                >
                    <LogOut size={20} className="mr-3" />
                    <span className="font-bold uppercase text-sm">{tr.auth.logout}</span>
                </Button>
            </div>
        </div>
    );
}
