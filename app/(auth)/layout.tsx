export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950">
            <div className="container mx-auto px-4 py-8">
                <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
                    <div className="w-full max-w-md">
                        {/* Logo */}
                        <div className="mb-8 text-center">
                            <h1 className="text-5xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                                🎓 Codoro
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300">
                                Kodlama Öğrenmenin En Eğlenceli Yolu
                            </p>
                        </div>

                        {/* Content */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
