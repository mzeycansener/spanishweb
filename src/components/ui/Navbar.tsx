import { Home, BookOpen, Trophy, Store, User, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface NavbarProps {
    currentView: string;
    onNavigate: (view: string) => void;
}

export function Navbar({ currentView, onNavigate }: NavbarProps) {
    const navItems = [
        { icon: Home, label: 'Lobby', id: 'lobby' },
        { icon: BookOpen, label: 'Curriculum', id: 'lobby' }, // Alias to lobby
        { icon: Trophy, label: 'Leaderboard', id: 'leaderboard' },
        { icon: Store, label: 'Shop', id: 'shop' },
        { icon: User, label: 'Profile', id: 'profile' },
        { icon: Settings, label: 'Settings', id: 'settings' },
        // { icon: Star, label: 'Premium', id: 'premium' }, // Potential future item
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
            className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 pointer-events-none"
        >
            <div className="bg-white/80 backdrop-blur-xl border border-stone-200/50 rounded-full px-6 py-3 flex items-center gap-2 shadow-2xl shadow-stone-500/10 ring-1 ring-white/50 pointer-events-auto">
                {navItems.map((item) => {
                    const isActive = currentView === item.id;
                    return (
                        <button
                            key={item.label}
                            onClick={() => onNavigate(item.id)}
                            className={cn(
                                "relative p-3 rounded-full transition-all duration-300 group hover:bg-stone-100",
                                isActive ? "text-white" : "text-stone-500 hover:text-brand-dark"
                            )}
                            title={item.label} // Tooltip fallback
                        >
                            {/* Icon */}
                            <div className={cn(
                                "relative z-10 transition-transform duration-300",
                                isActive ? "scale-110" : "group-hover:scale-110"
                            )}>
                                <item.icon className="w-6 h-6" />
                            </div>

                            {/* Active Background Pill */}
                            {isActive && (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="absolute inset-0 rounded-full bg-brand-purple shadow-[0_0_15px_rgba(225,29,72,0.4)] -z-0"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}

                            {/* Hover Glow */}
                            <div className="absolute inset-0 rounded-full bg-stone-100 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                        </button>
                    );
                })}
            </div>
        </motion.nav>
    );
}
