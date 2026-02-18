import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { cn } from '../../lib/utils';

export function LeaderboardView() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 text-white max-w-3xl mx-auto"
        >
            <header className="mb-12 text-center">
                <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-6 filter drop-shadow-glow animate-bounce" />
                <h2 className="text-4xl font-extrabold mb-2">Diamond League</h2>
                <p className="text-xl text-gray-300">Top 10 advance to the next league!</p>
            </header>

            <div className="bg-brand-dark/30 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10">
                {[
                    { name: "Maria Garcia", xp: 2450, avatar: "Maria" },
                    { name: "John Doe", xp: 2310, avatar: "John" },
                    { name: "Student Hero", xp: 2100, avatar: "Felix", isMe: true },
                    { name: "Sarah Smith", xp: 1950, avatar: "Sarah" },
                    { name: "Mike Ross", xp: 1800, avatar: "Mike" },
                ].map((user, i) => (
                    <div key={i} className={cn(
                        "flex items-center gap-4 p-4 border-b border-white/5 transition-colors",
                        user.isMe ? "bg-brand-purple/20" : "hover:bg-white/5"
                    )}>
                        <div className="w-8 text-center font-bold text-gray-400">{i + 1}</div>
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`}
                            className="w-12 h-12 rounded-full bg-gray-700"
                            alt={user.name}
                        />
                        <div className="flex-1">
                            <h4 className={cn("font-bold", user.isMe ? "text-brand-pink" : "text-white")}>
                                {user.name} {user.isMe && "(You)"}
                            </h4>
                        </div>
                        <div className="text-right font-mono font-bold text-brand-purple">
                            {user.xp} XP
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
