import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

export const metadata: Metadata = {
    title: "Coding E-Learning Platform",
    description: "The easiest way to learn coding.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased min-h-screen">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
