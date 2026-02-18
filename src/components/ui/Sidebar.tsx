import { Home, BookOpen, Trophy, Store, User, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';



interface SidebarProps {
    currentView: string;
    onNavigate: (view: string) => void;
}

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
    return (
        <motion.aside
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={cn(
                "hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0",
                "bg-brand-dark/95 backdrop-blur-xl border-r border-white/10",
                "shadow-glass z-50 py-6 px-4"
            )}
        >
            <div className="flex items-center gap-3 px-2 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-pink to-brand-purple flex items-center justify-center shadow-neon">
                    <span className="text-white font-bold text-xl">H</span>
                </div>
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                    HeroSpanish
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                {[
                    { icon: Home, label: 'Lobby', id: 'lobby' },
                    { icon: BookOpen, label: 'Curriculum', id: 'lobby' }, // Alias to lobby for now
                    { icon: Trophy, label: 'Leaderboard', id: 'leaderboard' },
                    { icon: Store, label: 'Shop', id: 'shop' },
                    { icon: User, label: 'Profile', id: 'profile' },
                    { icon: Settings, label: 'Settings', id: 'settings' },
                ].map((item) => {
                    const isActive = currentView === item.id;
                    return (
                        <button
                            key={item.label}
                            onClick={() => onNavigate(item.id)}
                            className={cn(
                                "w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group",
                                isActive
                                    ? "bg-white/10 shadow-lg border border-white/5"
                                    : "hover:bg-white/5 hover:translate-x-1"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "w-6 h-6 transition-colors",
                                    isActive ? "text-brand-pink" : "text-gray-400 group-hover:text-white"
                                )}
                            />
                            <span className={cn(
                                "font-medium text-lg",
                                isActive ? "text-white" : "text-gray-400 group-hover:text-white"
                            )}>
                                {item.label}
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="active-nav"
                                    className="absolute left-0 w-1 h-8 bg-brand-pink rounded-r-full"
                                />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-brand-purple overflow-hidden">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm">Student Hero</p>
                        <p className="text-brand-pink text-xs font-medium">Lvl 5 Explorer</p>
                    </div>
                </div>
            </div>
        </motion.aside>
    );
}
