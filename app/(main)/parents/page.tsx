'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { parentAPI } from '@/lib/api/parent';
import { ChildProgressCard } from '@/components/parent/ChildProgressCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Users } from 'lucide-react';
import { tr } from '@/lib/tr';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function ParentDashboardPage() {
    const [childEmail, setChildEmail] = useState('');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();
    const queryClient = useQueryClient();

    // Fetch children
    const { data: children, isLoading, error } = useQuery({
        queryKey: ['children'],
        queryFn: () => parentAPI.getLinkedChildren(),
        retry: false,
    });

    const isUnauthorized = error instanceof Error && (error.message.includes('403') || error.message.includes('Unauthorized'));

    // ... (rest of mutation)

    if (isUnauthorized) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-4">
                <Users size={64} className="text-gray-300" />
                <h2 className="text-2xl font-bold">Veli Bölümü</h2>
                <p className="text-gray-600 max-w-md">
                    Bu bölüm sadece veli hesapları içindir. Eğer çocuklarınızın gelişimini takip etmek istiyorsanız, lütfen bir veli hesabı ile giriş yapın.
                </p>
                <Button onClick={() => window.location.href = '/dashboard'}>Ana Sayfaya Dön</Button>
            </div>
        );
    }


    // Link child mutation
    const linkChildMutation = useMutation({
        mutationFn: (email: string) => parentAPI.linkChild({ childEmail: email }),
        onSuccess: () => {
            toast({
                title: "Başarılı",
                description: "Çocuk hesabı başarıyla bağlandı.",
            });
            setIsDialogOpen(false);
            setChildEmail('');
            queryClient.invalidateQueries({ queryKey: ['children'] });
        },
        onError: (error: Error) => {
            toast({
                variant: "destructive",
                title: "Hata",
                description: error.message,
            });
        }
    });

    const handleLinkChild = (e: React.FormEvent) => {
        e.preventDefault();
        if (childEmail) {
            linkChildMutation.mutate(childEmail);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        {tr.parent.title}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Çocuklarınızın gelişimini buradan takip edin.
                    </p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus size={18} />
                            {tr.parent.linkChild}
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{tr.parent.linkChild}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleLinkChild} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">{tr.parent.childEmail}</label>
                                <Input
                                    type="email"
                                    placeholder="cocuk@ornek.com"
                                    value={childEmail}
                                    onChange={(e) => setChildEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={linkChildMutation.isPending}>
                                {linkChildMutation.isPending ? tr.common.loading : tr.parent.link}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            ) : children && children.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {children.map((childProgress) => (
                        <ChildProgressCard key={childProgress.child.id} childProgress={childProgress} />
                    ))}
                </div>
            ) : (
                <Card className="bg-gray-50 border-dashed">
                    <CardContent className="flex flex-col items-center justify-center p-12 text-center text-gray-500">
                        <Users size={48} className="mb-4 opacity-50" />
                        <p className="text-lg font-medium">{tr.parent.noChildren}</p>
                        <p className="text-sm mb-4">Takip etmek için bir öğrenci hesabı bağlayın.</p>
                        <Button variant="outline" onClick={() => setIsDialogOpen(true)}>{tr.parent.linkChild}</Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
