import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import {
    BookOpen, Trophy, Flame, Users, ArrowRight, Star, Code2,
    CheckCircle2, Terminal, Laptop, BarChart, GraduationCap,
    Building2, Quote, PlayCircle
} from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100 overflow-x-hidden">
            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Code2 size={28} className="text-indigo-600 dark:text-indigo-400" />
                        <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                            Codoro
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600 dark:text-gray-300">
                        <Link href="#courses" className="hover:text-indigo-600 transition-colors">Dersler</Link>
                        <Link href="#features" className="hover:text-indigo-600 transition-colors">Özellikler</Link>
                        <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Fiyatlandırma</Link>
                        <Link href="#business" className="hover:text-indigo-600 transition-colors">Kurumsal</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link href="/login" className="hidden sm:block font-bold text-gray-600 hover:text-indigo-600 transition-colors text-sm">
                            Giriş Yap
                        </Link>
                        <Link href="/kayit">
                            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6">
                                Ücretsiz Başla
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="pt-32 pb-16 md:pt-48 md:pb-32 bg-[#F7FFFF] dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 max-w-2xl">
                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
                            Veri ve Yazılım Becerilerini <span className="text-indigo-600 dark:text-indigo-400">İnternette Geliştir</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                            Python, JavaScript, SQL ve daha fazlasını tarayıcınızdan çıkmadan öğrenin.
                            Video izlemek yok, kurulum yok. Sadece kod yazın.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link href="/kayit" className="w-full sm:w-auto">
                                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-indigo-600 hover:bg-indigo-700 font-bold">
                                    Öğrenmeye Başla
                                </Button>
                            </Link>
                            <Link href="/demo" className="w-full sm:w-auto">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 font-bold border-2">
                                    Demoyu İncele
                                </Button>
                            </Link>
                        </div>
                    </div>
                    <div className="relative hidden md:block">
                        {/* Abstract Hero Image / IDE Mockup */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 p-2 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 h-[400px] overflow-hidden relative">
                                <div className="flex gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="space-y-2 font-mono text-sm">
                                    <div className="text-gray-400">// Codoro ile kodlamayı öğren</div>
                                    <div className="flex">
                                        <span className="text-purple-500 mr-2">function</span>
                                        <span className="text-blue-500">learnToCode</span>
                                        <span className="text-gray-600">() {'{'}</span>
                                    </div>
                                    <div className="pl-4 flex">
                                        <span className="text-purple-500 mr-2">const</span>
                                        <span className="text-gray-800 dark:text-gray-200">skills</span>
                                        <span className="text-purple-500 mx-2">=</span>
                                        <span className="text-green-500">['Python', 'React', 'SQL']</span>;
                                    </div>
                                    <div className="pl-4 flex">
                                        <span className="text-purple-500 mr-2">return</span>
                                        <span className="text-green-500">"Geleceğini İnşa Et"</span>;
                                    </div>
                                    <div className="text-gray-600">{'}'}</div>

                                    <div className="mt-8 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded border border-indigo-100 dark:border-indigo-800">
                                        <div className="text-indigo-600 font-bold mb-1">🎉 Başarılı!</div>
                                        <div className="text-gray-600 dark:text-gray-300">İlk kodunu başarıyla yazdın. +50 XP kazandın!</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Social Proof / Trusted By */}
            <div className="py-12 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4">
                    <p className="text-center text-gray-500 font-medium mb-8 uppercase tracking-widest text-sm">
                        3,000+ Şirket ve Üniversite Tarafından Güveniliyor
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Placeholder Company Logos - Using text for now, in real app use SVGs */}
                        <div className="flex items-center gap-2 font-bold text-xl text-gray-700 dark:text-gray-300"><Building2 size={24} /> TechCorp</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-gray-700 dark:text-gray-300"><Code2 size={24} /> InnovateLabs</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-gray-700 dark:text-gray-300"><GlobeIcon size={24} /> GlobalData</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-gray-700 dark:text-gray-300"><DatabaseIcon size={24} /> DataSystems</div>
                        <div className="flex items-center gap-2 font-bold text-xl text-gray-700 dark:text-gray-300"><ServerIcon size={24} /> CloudNet</div>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="py-24 bg-gray-50 dark:bg-gray-900">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="w-full md:w-1/2">
                            {/* Features List styled like DataCamp */}
                            <div className="space-y-12">
                                <div className="flex gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 font-bold text-xl">1</div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Tarayıcınızda Öğrenin</h3>
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                                            Karmaşık kurulumlarla uğraşmayın. Derslerimiz, kod yazabilmeniz için hazır bir ortam sunar.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 font-bold text-xl">2</div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Uygulayarak Ustalaşın</h3>
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                                            Kısa videolar ve bol pratik. Anında geri bildirim alarak hatalarınızı hemen düzeltin.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold text-xl">3</div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Sertifikanızı Alın</h3>
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                                            Bölümleri tamamlayın, XP kazanın ve yeteneklerinizi kanıtlayan sertifikalara sahip olun.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <Terminal className="text-indigo-500" />
                                    Python Temelleri
                                </h3>

                                <div className="space-y-4">
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        Değişkeni tanımlayın ve ekrana yazdırın:
                                    </p>
                                    <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-300">
                                        <div><span className="text-purple-400">isim</span> = <span className="text-green-400">"Ali"</span></div>
                                        <div>print(<span className="text-green-400">"Merhaba, "</span> + isim)</div>
                                    </div>
                                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6">
                                        Kodu Çalıştır <PlayCircle className="ml-2 w-5 h-5" />
                                    </Button>
                                    <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border-l-4 border-green-500">
                                        <div className="text-sm font-mono text-gray-700 dark:text-gray-300">
                                            &gt; Merhaba, Ali
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Courses / Tracks */}
            <div className="py-24 bg-white dark:bg-gray-950" id="courses">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white text-center mb-16">
                        Kariyer Yolunuzu Seçin
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <CourseCard
                            title="Veri Bilimci"
                            icon={<BarChart className="text-green-600" size={32} />}
                            description="Python, SQL ve İstatistik ile verileri analiz etmeyi öğrenin."
                            tracks={["Python", "SQL", "Pandas", "Machine Learning"]}
                            color="border-green-500"
                        />
                        <CourseCard
                            title="Web Geliştirici"
                            icon={<Laptop className="text-blue-600" size={32} />}
                            description="Modern web siteleri ve uygulamaları oluşturun."
                            tracks={["HTML/CSS", "JavaScript", "React", "Next.js"]}
                            color="border-blue-500"
                        />
                        <CourseCard
                            title="Python Geliştirici"
                            icon={<Terminal className="text-yellow-600" size={32} />}
                            description="Dünyanın en popüler programlama dilinde uzmanlaşın."
                            tracks={["Python Temelleri", "Veri Yapıları", "Algoritmalar", "OOP"]}
                            color="border-yellow-500"
                        />
                    </div>

                    <div className="text-center mt-12">
                        <Button variant="outline" size="lg" className="border-2 font-bold text-gray-700">
                            Tüm Dersleri Gör
                        </Button>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-extrabold text-center mb-16 text-gray-900 dark:text-white">Kullanıcılarımız Ne Diyor?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <TestimonialCard
                            quote="Codoro sayesinde sıfırdan Python öğrendim ve ilk işimi buldum. Pratik odaklı olması harika."
                            author="Ayşe Y."
                            role="Veri Analisti"
                        />
                        <TestimonialCard
                            quote="Videolarda kaybolmak yerine kod yazarak öğrenmek çok daha kalıcı. Herkese tavsiye ederim."
                            author="Mehmet K."
                            role="Frontend Geliştirici"
                        />
                        <TestimonialCard
                            quote="Oyunlaştırılmış yapı motivasyonumu her zaman yüksek tuttu. Günlük serilerimi bozmamak için her gün giriyorum."
                            author="Zeynep T."
                            role="Öğrenci"
                        />
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-indigo-900 py-24 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                    </svg>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">
                        Bugün Kodlamaya Başlayın
                    </h2>
                    <p className="text-indigo-200 text-xl max-w-2xl mx-auto mb-10">
                        İlk dersinizi hemen tamamlayın ve ücretsiz sertifikanıza bir adım daha yaklaşın. Kredi kartı gerekmez.
                    </p>
                    <Link href="/kayit">
                        <Button size="lg" className="bg-white text-indigo-900 hover:bg-gray-100 font-bold px-10 py-8 text-xl">
                            Hesabını Oluştur
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <h4 className="text-white font-bold mb-4">Öğrenin</h4>
                            <ul className="space-y-2">
                                <li><Link href="#" className="hover:text-white">Python Öğren</Link></li>
                                <li><Link href="#" className="hover:text-white">SQL Öğren</Link></li>
                                <li><Link href="#" className="hover:text-white">R Öğren</Link></li>
                                <li><Link href="#" className="hover:text-white">Power BI</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Kaynaklar</h4>
                            <ul className="space-y-2">
                                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                                <li><Link href="#" className="hover:text-white">Kariyer Merkezi</Link></li>
                                <li><Link href="#" className="hover:text-white">Eğitmen Olun</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Şirket</h4>
                            <ul className="space-y-2">
                                <li><Link href="#" className="hover:text-white">Hakkımızda</Link></li>
                                <li><Link href="#" className="hover:text-white">İletişim</Link></li>
                                <li><Link href="#" className="hover:text-white">Kullanım Şartları</Link></li>
                            </ul>
                        </div>
                        <div>
                            <div className="flex items-center space-x-2 mb-4 text-white">
                                <Code2 size={24} />
                                <span className="text-xl font-bold">Codoro</span>
                            </div>
                            <p className="text-sm">
                                Geleceğin yazılımcılarını yetiştiriyoruz.
                            </p>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-8 text-center text-sm">
                        © 2026 Codoro Inc. Tüm hakları saklıdır.
                    </div>
                </div>
            </footer>
        </div>
    );
}

function CourseCard({ title, icon, description, tracks, color }: { title: string, icon: any, description: string, tracks: string[], color: string }) {
    return (
        <Card className={`border-t-4 ${color} hover:shadow-xl transition-shadow duration-300`}>
            <CardHeader>
                <div className="mb-4">{icon}</div>
                <CardTitle className="text-xl font-bold">{title}</CardTitle>
                <CardDescription className="text-base mt-2">{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {tracks.map((track, i) => (
                        <div key={i} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                            <CheckCircle2 size={16} className="text-gray-400 mr-2" />
                            {track}
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="ghost" className="w-full justify-between group text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/20">
                    Odağı İncele <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
            </CardFooter>
        </Card>
    )
}

function TestimonialCard({ quote, author, role }: { quote: string, author: string, role: string }) {
    return (
        <Card className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-10">
                <Quote size={40} />
            </div>
            <CardContent className="pt-8">
                <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={16} className="text-yellow-400 fill-yellow-400" />
                    ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">"{quote}"</p>
                <div>
                    <div className="font-bold text-gray-900 dark:text-white">{author}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{role}</div>
                </div>
            </CardContent>
        </Card>
    )
}

function GlobeIcon({ size }: { size: number }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
}

function DatabaseIcon({ size }: { size: number }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-database"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" /></svg>
}

function ServerIcon({ size }: { size: number }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-server"><rect width="20" height="8" x="2" y="2" rx="2" ry="2" /><rect width="20" height="8" x="2" y="14" rx="2" ry="2" /><line x1="6" x2="6.01" y1="6" y2="6" /><line x1="6" x2="6.01" y1="18" y2="18" /></svg>
}
