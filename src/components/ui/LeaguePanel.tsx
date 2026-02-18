import { TrendingUp, User as UserIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export function LeaguePanel() {
    return (
        <motion.aside
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={cn(
                "hidden xl:flex flex-col w-80 h-screen fixed right-0 top-0",
                "bg-brand-dark/95 backdrop-blur-xl border-l border-white/10",
                "shadow-glass z-50 py-6 px-4 overflow-y-auto"
            )}
        >
            <div className="mb-8">
                <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                    <TrendingUp className="text-brand-pink" />
                    Diamond League
                </h2>

                <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((rank) => (
                        <div
                            key={rank}
                            className={cn(
                                "flex items-center gap-3 p-3 rounded-xl transition-all",
                                rank === 1 ? "bg-gradient-to-r from-amber-500/20 to-amber-700/5 border border-amber-500/30" : "bg-white/5 hover:bg-white/10"
                            )}
                        >
                            <div className={cn(
                                "w-6 h-6 flex items-center justify-center font-bold text-sm",
                                rank === 1 ? "text-amber-400" : "text-gray-400"
                            )}>
                                {rank}
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-700/50 flex items-center justify-center">
                                <UserIcon className="w-4 h-4 text-gray-300" />
                            </div>
                            <div className="flex-1">
                                <p className={cn("text-sm font-medium", rank === 1 ? "text-amber-200" : "text-gray-300")}>
                                    User {rank}
                                </p>
                                <p className="text-xs text-gray-500">{1500 - (rank * 100)} XP</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-pink/10 border border-brand-purple/30">
                <h3 className="text-white font-bold mb-2">Daily Quests</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-300">
                            <span>Complete 3 Lessons</span>
                            <span>1/3</span>
                        </div>
                        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full w-1/3 bg-brand-pink rounded-full" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-300">
                            <span>Earn 50 XP</span>
                            <span>45/50</span>
                        </div>
                        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full w-[90%] bg-brand-purple rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
        </motion.aside>
    );
}
