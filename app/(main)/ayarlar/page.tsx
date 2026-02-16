'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { tr } from '@/lib/tr';
import { useToast } from '@/hooks/use-toast';
import { Settings as SettingsIcon, User, Shield, Bell, Moon, Sun } from 'lucide-react';

export default function SettingsPage() {
    const { user, isLoadingUser } = useAuth();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const [displayName, setDisplayName] = useState('');
    const [age, setAge] = useState('');

    useEffect(() => {
        if (user?.profile) {
            setDisplayName(user.profile.displayName);
            setAge(user.profile.age?.toString() || '');
        }
    }, [user]);

    const updateProfileMutation = useMutation({
        mutationFn: async (data: { displayName: string; age: number }) => {
            const response = await fetch('/api/profile', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Profil güncellenemedi');
            return response.json();
        },
        onSuccess: () => {
            toast({
                title: 'Başarılı',
                description: 'Profiliniz güncellendi.',
            });
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
        onError: (error) => {
            toast({
                variant: 'destructive',
                title: 'Hata',
                description: error.message,
            });
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfileMutation.mutate({
            displayName,
            age: parseInt(age)
        });
    };

    if (isLoadingUser) return <div className="p-8 text-center">{tr.common.loading}</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                    <SettingsIcon className="w-8 h-8 text-indigo-500" />
                    Ayarlar
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Hesap bilgilerinizi ve uygulama tercihlerini buradan yönetin.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
                {/* Sidebar Navigation */}
                <div className="space-y-2">
                    <SidebarItem icon={<User size={18} />} label="Profil" active />
                    <SidebarItem icon={<Shield size={18} />} label="Güvenlik" />
                    <SidebarItem icon={<Bell size={18} />} label="Bildirimler" />
                </div>

                {/* Main Content */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profil Bilgileri</CardTitle>
                            <CardDescription>
                                Diğer kullanıcıların sizi nasıl göreceğini belirleyin.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="displayName">{tr.auth.displayName}</Label>
                                    <Input
                                        id="displayName"
                                        value={displayName}
                                        onChange={e => setDisplayName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="age">{tr.auth.age}</Label>
                                    <Input
                                        id="age"
                                        type="number"
                                        value={age}
                                        onChange={e => setAge(e.target.value)}
                                        required
                                        min="7"
                                        max="100"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>E-posta</Label>
                                    <Input value={user?.email || ''} disabled className="bg-gray-50 opacity-70" />
                                    <p className="text-xs text-gray-500">E-posta adresi değiştirilemez.</p>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full md:w-auto px-10"
                                    disabled={updateProfileMutation.isPending}
                                >
                                    {updateProfileMutation.isPending ? tr.common.loading : tr.common.save}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Tema Tercihi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-4">
                                <Button variant="outline" className="flex-1 gap-2 py-8 border-2">
                                    <Sun size={20} />
                                    Aydınlık
                                </Button>
                                <Button variant="outline" className="flex-1 gap-2 py-8 border-2 border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300">
                                    <Moon size={20} />
                                    Karanlık
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-red-100 dark:border-red-900/30">
                        <CardHeader>
                            <CardTitle className="text-red-600 dark:text-red-400">Tehlikeli Bölge</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-500 mb-4">Hesabınızı sildiğinizde tüm verileriniz kalıcı olarak kaldırılır.</p>
                            <Button variant="destructive" outline>Hesabı Sil</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
    return (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-not-allowed transition-colors ${active ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300 font-bold' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
            {icon}
            <span>{label}</span>
        </div>
    );
}
