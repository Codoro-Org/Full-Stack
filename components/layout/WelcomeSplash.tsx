'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { Code2, X, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function WelcomeSplash() {
    const [stage, setStage] = useState<'splash' | 'video' | 'hidden'>('splash');
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check local storage for first visit
        const hasVisited = localStorage.getItem('codoro_has_visited');

        // Show splash for 2.5 seconds first
        const timer = setTimeout(() => {
            if (!hasVisited) {
                // If first visit, transition to video
                setStage('video');
            } else {
                // If returning, just hide
                if (pathname !== '/') {
                    router.push('/');
                }
                setStage('hidden');
            }
        }, 2500);

        return () => clearTimeout(timer);
    }, [router, pathname]);

    useEffect(() => {
        if (stage === 'video' && videoRef.current) {
            // Attempt to play
            videoRef.current.play().catch(e => {
                console.log("Autoplay blocked, muting and trying again", e);
                setIsMuted(true);
                if (videoRef.current) {
                    videoRef.current.muted = true;
                    videoRef.current.play();
                }
            });
        }
    }, [stage]);

    const handleFinish = () => {
        localStorage.setItem('codoro_has_visited', 'true');
        setStage('hidden');
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    // Video component
    const VideoModal = () => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black font-sans flex items-center justify-center overflow-hidden"
        >
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    playsInline
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                    onEnded={handleFinish}
                >
                    Your browser does not support the video tag.
                </video>

                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 w-full h-full flex flex-col justify-between p-6 md:p-12">
                {/* Top Controls */}
                <div className="flex justify-between items-start">
                    {/* Mute Toggle */}
                    <button
                        onClick={toggleMute}
                        className="p-3 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-105"
                    >
                        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                    </button>

                    {/* Skip Button (Top Right) */}
                    <button
                        onClick={handleFinish}
                        className="group flex items-center gap-2 px-4 py-2 bg-black/30 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all"
                    >
                        <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">Tümünü Atla</span>
                        <X size={24} />
                    </button>
                </div>

                {/* Bottom Content */}
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 pb-8">
                    <div className="text-white max-w-2xl">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">
                                Geleceği Kodlamaya <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Hazır Mısın?</span>
                            </h2>
                            <p className="text-lg md:text-xl text-gray-200 font-light leading-relaxed">
                                Codoro ile yazılım dünyasına heyecan verici bir yolculuğa çık.
                                Oyunlaştırılmış dersler ve gerçek projelerle öğren.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        <Button
                            onClick={handleFinish}
                            className="bg-white text-indigo-900 hover:bg-indigo-50 text-lg py-8 px-10 rounded-2xl font-extrabold shadow-2xl hover:shadow-indigo-500/20 transform hover:-translate-y-1 transition-all"
                        >
                            Hemen Başla <ArrowRight className="ml-3 h-6 w-6" />
                        </Button>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );

    return (
        <AnimatePresence mode='wait'>
            {stage === 'splash' && (
                <motion.div
                    key="splash"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-gray-950 font-sans"
                >
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "backOut" }}
                        className="flex flex-col items-center"
                    >
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full animate-pulse"></div>
                            <Code2 size={80} className="text-indigo-600 dark:text-indigo-400 relative z-10" />
                        </div>

                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4"
                        >
                            Codoro
                        </motion.h1>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="text-xl text-gray-500 dark:text-gray-400 font-medium"
                        >
                            Yazılımı Eğlenerek Öğren
                        </motion.p>
                    </motion.div>

                    <div className="absolute bottom-12">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: 200 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ delay: 0.5, duration: 2 }}
                            className="h-1 bg-indigo-500 rounded-full"
                        />
                    </div>
                </motion.div>
            )}

            {stage === 'video' && <VideoModal key="video" />}
        </AnimatePresence>
    );
}
