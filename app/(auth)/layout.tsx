// Auth Layout - Redesigned
import Link from 'next/link';
import { ArrowLeft, Code2 } from 'lucide-react';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 lg:p-8">
            <div className="w-full max-w-7xl bg-white rounded-[32px] shadow-2xl overflow-hidden flex min-h-[680px] border border-gray-100">

                {/* Left Side - Visual & Branding */}
                <div className="hidden lg:flex w-[45%] bg-[#0A0F1C] relative flex-col justify-between p-16 text-white overflow-hidden">
                    {/* Abstract Blue Background Effect */}
                    <div className="absolute inset-0 z-0">
                        {/* Geometric shapes/gradients to mimic the 'VidPro' style */}
                        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-[-10%] left-[-20%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-3xl"></div>

                        {/* Grid Pattern Overlay */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                        {/* Diagonal Lines / Geometric Element */}
                        <div className="absolute inset-0 opacity-30">
                            <div className="absolute top-0 right-0 w-full h-full border-r border-white/10 rotate-12 transform origin-top-right"></div>
                            <div className="absolute top-0 right-[20%] w-full h-full border-r border-white/5 rotate-12 transform origin-top-right"></div>
                            <div className="absolute top-0 right-[40%] w-full h-full border-r border-white/5 rotate-12 transform origin-top-right"></div>
                        </div>
                    </div>

                    {/* Logo Area */}
                    <Link href="/" className="relative z-10 flex items-center gap-2 group w-fit">
                        <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition-colors">
                            <Code2 className="text-white h-6 w-6" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Codoro</span>
                    </Link>

                    {/* Main Text Content */}
                    <div className="relative z-10 space-y-6">
                        <h2 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
                            Daha Akıllıca Kodla.<br />
                            <span className="text-indigo-400">Daha Hızlı Öğren.</span><br />
                            Her Yerde Geliştir.
                        </h2>
                        <p className="text-lg text-gray-400 max-w-md leading-relaxed">
                            Kısa videolar ve etkileşimli alıştırmalarla yazılım dünyasına adım at.
                            Kariyerini Codoro ile şekillendir.
                        </p>
                    </div>

                    {/* Footer / Quote */}
                    <div className="relative z-10">
                        <div className="flex gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map(i => (
                                <svg key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            ))}
                        </div>
                        <p className="text-sm font-medium text-gray-300">"Codoro ile yazılım öğrenmek oyun oynamak gibi!"</p>
                        <p className="text-xs text-gray-500 mt-1">Ahmet Y. - Frontend Geliştirici</p>
                    </div>
                </div>

                {/* Right Side - Form Container */}
                <div className="w-full lg:w-[55%] p-8 sm:p-12 md:p-16 flex flex-col justify-center relative bg-white">
                    <Link href="/" className="absolute top-8 left-8 lg:hidden flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Ana Sayfaya Dön
                    </Link>

                    <div className="w-full max-w-md mx-auto">
                        {children}
                    </div>

                    {/* Footer Links (Terms, Privacy) */}
                    <div className="mt-8 text-center text-xs text-gray-400">
                        <Link href="/terms" className="hover:underline">Kullanım Şartları</Link>
                        <span className="mx-2">•</span>
                        <Link href="/privacy" className="hover:underline">Gizlilik Politikası</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
