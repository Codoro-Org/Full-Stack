'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { tr } from '@/lib/tr';
import Link from 'next/link';

export function RegisterForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [age, setAge] = useState('');
    const { register, isRegistering } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        register({
            email,
            password,
            displayName,
            age: parseInt(age),
        });
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                {tr.auth.createAccount}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="displayName">{tr.auth.displayName}</Label>
                    <Input
                        id="displayName"
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        required
                        placeholder="Adınız"
                        disabled={isRegistering}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="age">{tr.auth.age}</Label>
                    <Input
                        id="age"
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                        min="7"
                        max="100"
                        placeholder="14"
                        disabled={isRegistering}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">{tr.auth.email}</Label>
                    <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="ornek@email.com"
                        disabled={isRegistering}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">{tr.auth.password}</Label>
                    <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        placeholder="••••••••"
                        disabled={isRegistering}
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isRegistering}
                >
                    {isRegistering ? tr.common.loading : tr.auth.register}
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                {tr.auth.alreadyHaveAccount}{' '}
                <Link
                    href="/login"
                    className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                    {tr.auth.login}
                </Link>
            </p>
        </div>
    );
}
