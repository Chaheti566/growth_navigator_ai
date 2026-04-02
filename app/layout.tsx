import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Aura | Zero-Touch Social Media AI",
  description: "Your fully automated, AI-powered social media agency.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <div className="flex flex-col min-h-screen">
          <header className="fixed top-0 w-full z-[100] glass border-b border-white/10 backdrop-blur-3xl shadow-2xl">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                  A
                </div>
                <div className="flex flex-col -space-y-1">
                    <span className="font-bold text-lg tracking-tight text-white">Aura AI</span>
                    <span className="text-[10px] text-primary font-bold uppercase tracking-widest opacity-80">Intelligence</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden md:flex px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-muted-foreground font-bold tracking-widest uppercase">
                  v1.2.0-Alpha
                </div>
                <div className="w-8 h-8 rounded-full bg-secondary border border-white/10" />
              </div>
            </div>
          </header>
          <main className="flex-1 pt-16">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
