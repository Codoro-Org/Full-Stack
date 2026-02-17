'use client';

import { Button } from '@/components/ui/button';
import { tr } from '@/lib/tr';
import Link from 'next/link';
import { User, Baby } from 'lucide-react';

interface AuthChoiceProps {
    type: 'login' | 'register';
}

export function AuthChoice({ type }: AuthChoiceProps) {
    const baseUrl = type === 'login' ? '/login' : '/kayit';
    const title = type === 'login' ? tr.auth.selectRole : tr.auth.selectRegisterRole;

    return (
        <div className="w-full max-w-md mx-auto p-6 space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                    {title}
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                    {type === 'login'
                        ? 'Hesabınıza erişmek için bir seçim yapın'
                        : 'Yeni bir hesap oluşturmak için bir seçim yapın'}
                </p>
            </div>

            <div className="grid gap-6">
                <Link href={`${baseUrl}/kendim`} className="block group">
                    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-500 hover:shadow-md dark:border-gray-800 dark:bg-gray-950 dark:hover:border-indigo-400">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400">
                                <User className="h-6 w-6" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100">
                                    {tr.auth.forMyself}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Kendi hesabıma giriş yapmak istiyorum
                                </p>
                            </div>
                        </div>
                    </div>
                </Link>

                <Link href={`${baseUrl}/cocugum`} className="block group">
                    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-pink-500 hover:shadow-md dark:border-gray-800 dark:bg-gray-950 dark:hover:border-pink-400">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400">
                                <Baby className="h-6 w-6" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100">
                                    {tr.auth.forChild}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Çocuğumun hesabına giriş yapmak istiyorum
                                </p>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>

            <div className="text-center text-sm">
                <Link
                    href={type === 'login' ? '/kayit' : '/login'}
                    className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                    {type === 'login'
                        ? "Hesabın yok mu? Kayıt Ol"
                        : "Zaten hesabın var mı? Giriş Yap"}
                </Link>
            </div>
        </div>
    );
}
