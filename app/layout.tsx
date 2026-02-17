import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/lib/query-client";
import { Toaster } from "@/components/ui/toaster";
import { WelcomeSplash } from "@/components/layout/WelcomeSplash";

export const metadata: Metadata = {
    title: "Codoro - Gamified Learning Platform",
    description: "A Duolingo-style platform for software education",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr">
            <body>
                <QueryProvider>
                    <WelcomeSplash />
                    {children}
                    <Toaster />
                </QueryProvider>
            </body>
        </html>
    );
}
