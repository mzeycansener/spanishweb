import { motion } from 'framer-motion';
import { Calendar, MapPin, Award } from 'lucide-react';

export function ProfileView() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 text-white max-w-4xl mx-auto"
        >
            <div className="bg-brand-dark/50 backdrop-blur-md rounded-[3rem] p-8 border border-white/10 shadow-glass">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-40 h-40 rounded-full border-4 border-brand-purple overflow-hidden shadow-2xl">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-center md:text-left flex-1">
                        <h2 className="text-4xl font-extrabold mb-2">Student Hero</h2>
                        <p className="text-brand-pink font-medium text-lg mb-6">Level 5 Explorer</p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-300">
                            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
                                <Calendar className="w-4 h-4" /> Joined Feb 2026
                            </div>
                            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
                                <MapPin className="w-4 h-4" /> Madrid, Spain
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: "Total XP", value: "12,450", icon: Award },
                        { label: "Day Streak", value: "7", icon: Zap },
                        { label: "Words Learned", value: "142", icon: BookOpen },
                        { label: "Badges", value: "5", icon: Trophy },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white/5 p-4 rounded-2xl flex flex-col items-center">
                            <stat.icon className="w-6 h-6 text-brand-purple mb-2" />
                            <span className="text-2xl font-bold">{stat.value}</span>
                            <span className="text-xs text-gray-400 uppercase tracking-widest">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
import { BookOpen, Trophy, Zap } from 'lucide-react';
