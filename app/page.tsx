import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Trophy, Flame, Users, ArrowRight, Star, Code2 } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 overflow-x-hidden">
            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Code2 size={24} className="text-indigo-600 dark:text-indigo-400" />
                        <span className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                            Codoro
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link href="/login" className="hidden md:block font-bold text-gray-600 hover:text-indigo-600 transition-colors">
                            GİRİŞ YAP
                        </Link>
                        <Link href="/kayit">
                            <Button className="btn-duo-green px-6 font-extrabold tracking-wide">
                                BAŞLA
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-200 via-white to-white dark:from-indigo-950 dark:via-gray-950 dark:to-gray-950 -z-10"></div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 font-bold text-sm tracking-wide uppercase border border-indigo-100 dark:border-indigo-800 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        🚀 Geleceğin Yazılımcıları İçin
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-8 tracking-tight leading-tight max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                        Kodlama Öğrenmenin <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
                            En Eğlenceli Yolu
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
                        Oyunlaştırılmış dersler, XP puanları ve günlük serilerle yazılım dünyasına adım at. Sıkılmadan, eğlenerek öğren!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-700 delay-300">
                        <Link href="/kayit" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-7 btn-duo-green font-extrabold tracking-widest uppercase">
                                Ücretsiz Başla
                            </Button>
                        </Link>
                        <Link href="/demo" className="w-full sm:w-auto">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-7 font-extrabold tracking-widest uppercase border-2 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all">
                                Demoyu Gör
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Floating Elements (Decorative) */}
                <div className="absolute top-1/3 left-[10%] w-16 h-16 bg-yellow-400 rounded-2xl rotate-12 opacity-20 blur-xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-[10%] w-24 h-24 bg-purple-500 rounded-full opacity-20 blur-xl animate-pulse delay-700"></div>
            </div>

            {/* Features Grid */}
            <div className="py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Neden Codoro?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Sıkıcı video dersleri unutun. İnteraktif, pratik odaklı ve ödüllendirici bir öğrenme deneyimi.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<BookOpen className="text-white" size={24} />}
                            color="bg-indigo-500"
                            title="İnteraktif Dersler"
                            description="Sadece izleme, kod yaz! Anında geri bildirim alarak öğren."
                        />
                        <FeatureCard
                            icon={<Trophy className="text-white" size={24} />}
                            color="bg-yellow-500"
                            title="XP ve Ligler"
                            description="Puan topla, arkadaşlarınla yarış ve liderlik tablosunda yüksel."
                        />
                        <FeatureCard
                            icon={<Flame className="text-white" size={24} />}
                            color="bg-orange-500"
                            title="Günlük Seriler"
                            description="Her gün düzenli çalışarak ateşini koru ve alışkanlık kazan."
                        />
                        <FeatureCard
                            icon={<Code2 className="text-white" size={24} />}
                            color="bg-green-500"
                            title="Gerçek Projeler"
                            description="Teoride kalma, gerçek dünya projeleri geliştirerek portföyünü oluştur."
                        />
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="py-12 bg-white dark:bg-gray-950 border-t dark:border-gray-800">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center space-x-2 mb-4 opacity-50">
                        <Code2 size={24} />
                        <span className="font-bold text-xl">Codoro</span>
                    </div>
                    <p className="text-gray-400 text-sm">© 2026 Codoro. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </div>
    );
}

function FeatureCard({
    icon,
    color,
    title,
    description,
}: {
    icon: React.ReactNode;
    color: string;
    title: string;
    description: string;
}) {
    return (
        <Card className="border-none shadow-xl shadow-gray-200/50 dark:shadow-none bg-white dark:bg-gray-800 hover:-translate-y-1 transition-transform duration-300">
            <CardHeader>
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4 shadow-lg ring-4 ring-white dark:ring-gray-800`}>
                    {icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-800 dark:text-gray-100">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm font-medium">{description}</p>
            </CardContent>
        </Card>
    );
}
