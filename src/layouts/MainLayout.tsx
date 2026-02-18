import type { ReactNode } from 'react';
import { Mascot } from '../components/ui/Mascot';
import { Footer } from '../components/ui/Footer';
import { cn } from '../lib/utils';

interface MainLayoutProps {
    children: ReactNode;
    currentView: string;
    onNavigate: (view: string) => void;
}

export function MainLayout({ children }: MainLayoutProps) {

    return (
        <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-purple/20 blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-pink/20 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>

            {/* Top Navigation Bar - Moved to App.tsx for fixed positioning context */}
            {/* <Navbar currentView={currentView} onNavigate={onNavigate} /> */}

            <main className={cn(
                "min-h-screen transition-all duration-300",
                "p-4 md:p-8 pt-24" // Add top padding to clear Navbar
            )}>
                <div className="max-w-4xl mx-auto relative">
                    {children}
                </div>

                {/* Floating Mascot */}
                <div className="fixed bottom-0 left-4 p-4 z-30 hidden md:block">
                    <Mascot variant="idle" message="¡Hola! I'm here to help." />
                </div>
            </main>
            <Footer />
        </div>
    );
}
