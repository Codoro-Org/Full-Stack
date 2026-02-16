'use client';

import { useShop } from '@/hooks/useShop';
import { ShopItem } from '@prisma/client';
import { tr } from '@/lib/tr';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Coins, Check, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function ShopPage() {
    const { items, isLoadingItems, balance, isLoadingBalance, inventory, purchase, isPurchasing } = useShop();
    const { toast } = useToast();

    const handlePurchase = (item: ShopItem) => {
        if ((balance || 0) < item.cost) {
            toast({
                variant: 'destructive',
                title: tr.shop.insufficientFunds,
                description: 'Daha fazla ders tamamlayarak para kazanabilirsin!',
            });
            return;
        }

        purchase({ itemId: item.id }, {
            onSuccess: () => {
                toast({
                    title: tr.shop.purchaseSuccess,
                    description: `${item.name} envanterine eklendi.`,
                });
            },
            onError: (error) => {
                toast({
                    variant: 'destructive',
                    title: tr.shop.purchaseError,
                    description: error.message,
                });
            }
        });
    };

    const isOwned = (itemId: string) => {
        return inventory?.some((i: any) => i.itemId === itemId);
    };

    if (isLoadingItems || isLoadingBalance) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <ShoppingBag className="h-8 w-8 text-indigo-600" />
                        {tr.shop.title}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        {tr.shop.description}
                    </p>
                </div>

                <div className="flex items-center gap-2 bg-yellow-100 dark:bg-yellow-900/30 px-6 py-3 rounded-full border border-yellow-200 dark:border-yellow-700">
                    <Coins className="h-6 w-6 text-yellow-600 dark:text-yellow-500" />
                    <span className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">
                        {balance}
                    </span>
                </div>
            </div>

            {/* Items Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items?.map((item: ShopItem) => {
                    const owned = isOwned(item.id);
                    const canAfford = (balance || 0) >= item.cost;
                    // Consumables (POWERUP) can be bought multiple times usually, but for now specific checking logic
                    const isConsumable = item.type === 'POWERUP';
                    const showOwned = owned && !isConsumable;

                    return (
                        <Card key={item.id} className="overflow-hidden transition-all hover:shadow-lg border-2 hover:border-indigo-500/50">
                            <CardHeader className="p-0">
                                <div className="aspect-[4/3] relative bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center p-6">
                                    {/* Placeholder for item image if URL fails or using simple icons */}
                                    {item.imageUrl ? (
                                        <div className="relative h-24 w-24">
                                            {/* Using a generic icon if image load fails or just for MVP style */}
                                            {item.type === 'POWERUP' && <div className="text-6xl">⚡</div>}
                                            {item.type === 'AVATAR' && <div className="text-6xl">👤</div>}
                                            {item.type === 'THEME' && <div className="text-6xl">🎨</div>}
                                        </div>
                                    ) : (
                                        <div className="text-6xl">🎁</div>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <Badge variant="outline" className="text-xs">
                                        {item.type}
                                    </Badge>
                                </div>
                                <CardTitle className="text-lg font-bold mb-1">{item.name}</CardTitle>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {item.description}
                                </p>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                                {showOwned ? (
                                    <Button variant="secondary" className="w-full cursor-default" disabled>
                                        <Check className="mr-2 h-4 w-4" />
                                        {tr.shop.owned}
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() => handlePurchase(item)}
                                        disabled={!canAfford || isPurchasing}
                                        className={`w-full ${!canAfford ? 'opacity-80' : ''}`}
                                        variant={canAfford ? 'default' : 'outline'}
                                    >
                                        <Coins className="mr-2 h-4 w-4" />
                                        {item.cost}
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
