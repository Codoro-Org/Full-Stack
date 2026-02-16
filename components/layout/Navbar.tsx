'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { tr } from '@/lib/tr';
import { Trophy, Flame, LogOut, Home, BookOpen, User, Users, Coins, ShoppingBag } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { gamificationAPI } from '@/lib/api/gamification';
import { shopAPI } from '@/lib/api/shop';

export function Navbar() {
    const pathname = usePathname();
    const { logout, isLoggingOut, user } = useAuth(); // Assuming useAuth returns user

    // Fetch XP and streak for navbar display
    const { data: xpData } = useQuery({
        queryKey: ['xp'],
        queryFn: () => gamificationAPI.getUserXP(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    const { data: streakData } = useQuery({
        queryKey: ['streak'],
        queryFn: () => gamificationAPI.getUserStreak(),
        staleTime: 1000 * 60 * 5,
    });

    const { data: balance } = useQuery({
        queryKey: ['userBalance'],
        queryFn: () => user ? shopAPI.getBalance(user.id) : 0,
        enabled: !!user,
        staleTime: 1000 * 60 * 1, // 1 minute
    });

    return (
        <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/dashboard" className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                            🎓 Codoro
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-6">
                        <NavLink href="/dashboard" icon={<Home size={18} />} active={pathname === '/dashboard'}>
                            {tr.common.home}
                        </NavLink>
                        <NavLink href="/kurslar" icon={<BookOpen size={18} />} active={pathname?.startsWith('/kurslar')}>
                            {tr.courses.title}
                        </NavLink>
                        <NavLink href="/dukkan" icon={<ShoppingBag size={18} />} active={pathname === '/dukkan'}>
                            {tr.shop.title}
                        </NavLink>
                        <NavLink href="/leaderboard" icon={<Trophy size={18} />} active={pathname === '/leaderboard'}>
                            {tr.leaderboard?.title || 'Liderlik Tablosu'}
                        </NavLink>
                        <NavLink href="/profil" icon={<User size={18} />} active={pathname === '/profil'}>
                            {tr.profile.title}
                        </NavLink>
                        <NavLink href="/parents" icon={<Users size={18} />} active={pathname === '/parents'}>
                            {tr.parent.title}
                        </NavLink>
                    </div>

                    {/* Stats & Logout */}
                    <div className="flex items-center space-x-4">
                        {/* Coins Badge */}
                        {balance !== undefined && (
                            <Badge variant="secondary" className="hidden sm:flex items-center space-x-1 border-yellow-400 bg-yellow-50 text-yellow-700">
                                <Coins size={14} className="text-yellow-500" />
                                <span>{balance}</span>
                            </Badge>
                        )}

                        {/* XP Badge */}
                        {xpData && (
                            <Badge variant="secondary" className="hidden sm:flex items-center space-x-1">
                                <Trophy size={14} className="text-yellow-600" />
                                <span>{xpData.totalXP} XP</span>
                                <span className="text-xs text-gray-500">• Lv {xpData.level}</span>
                            </Badge>
                        )}

                        {/* Streak Badge */}
                        {streakData && streakData.currentStreak > 0 && (
                            <Badge variant="secondary" className="flex items-center space-x-1">
                                <Flame size={14} className="text-orange-500" />
                                <span>{streakData.currentStreak}</span>
                            </Badge>
                        )}

                        {/* Logout */}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => logout()}
                            disabled={isLoggingOut}
                        >
                            <LogOut size={18} />
                            <span className="ml-2 hidden md:inline">{tr.auth.logout}</span>
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

function NavLink({
    href,
    icon,
    active,
    children,
}: {
    href: string;
    icon: React.ReactNode;
    active?: boolean;
    children: React.ReactNode;
}) {
    return (
        <Link
            href={href}
            className={`flex items-center space-x-1 text-sm font-medium transition-colors ${active
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`}
        >
            {icon}
            <span>{children}</span>
        </Link>
    );
}
