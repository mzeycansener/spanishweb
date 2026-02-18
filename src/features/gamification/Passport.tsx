import { motion } from 'framer-motion';
import { X, Award, Plane, Star } from 'lucide-react';

interface PassportProps {
    onClose: () => void;
}

const STAMPS = [
    { id: 1, title: 'Madrid Arrival', icon: '🇪🇸', date: 'Oct 12', desc: 'Completed Unit 1', color: 'text-red-500 border-red-500/50' },
    { id: 2, title: 'Tapas Expert', icon: '🥘', date: 'Oct 15', desc: 'Completed Unit 5', color: 'text-amber-500 border-amber-500/50' },
    { id: 3, title: 'City Navigator', icon: '🗺️', date: 'Oct 18', desc: 'Completed Unit 4', color: 'text-blue-500 border-blue-500/50' },
];

export function Passport({ onClose }: PassportProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md perspective-1000"
        >
            <motion.div
                initial={{ rotateX: 20, rotateY: -20, opacity: 0, scale: 0.8 }}
                animate={{ rotateX: 0, rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="relative w-full max-w-lg aspect-[3/4] bg-[#2a1b3d] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border sm:border-4 border-[#4a3b5d]"
            >
                {/* Gold Foil Border Effect */}
                <div className="absolute inset-2 rounded-[1.5rem] border border-amber-500/30 pointer-events-none" />
                <div className="absolute inset-3 rounded-[1.2rem] border border-amber-500/10 pointer-events-none" />

                {/* Cover Texture Effect */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-40 mix-blend-overlay pointer-events-none" />

                {/* Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 opacity-30 pointer-events-none" />

                {/* Header */}
                <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-black/40 to-transparent flex flex-col items-center justify-center z-10">
                    <div className="w-16 h-16 rounded-full bg-[#1a0b2e] flex items-center justify-center border-2 border-amber-500 mb-2 shadow-lg shadow-amber-500/20">
                        <Plane className="w-8 h-8 text-amber-500" />
                    </div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 bg-clip-text text-transparent tracking-[0.2em] uppercase font-serif">Passport</h2>
                    <p className="text-[10px] text-amber-500/60 uppercase tracking-widest mt-1">Antigravity Learning Systems</p>
                </div>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 border border-white/10 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Stamps Grid */}
                <div className="mt-36 p-8 grid grid-cols-2 gap-6 relative z-10">
                    {STAMPS.map((stamp, i) => (
                        <motion.div
                            key={stamp.id}
                            initial={{ scale: 0, rotate: -20, opacity: 0 }}
                            animate={{ scale: 1, rotate: Math.random() * 10 - 5, opacity: 1 }}
                            transition={{ delay: i * 0.15, type: "spring", bounce: 0.5 }}
                            className={`aspect-square bg-[#e8e6e3] rounded-sm shadow-md flex flex-col items-center justify-center p-2 relative group cursor-help overflow-hidden ${Math.random() > 0.5 ? 'rotate-2' : '-rotate-1'}`}
                        >
                            {/* Ink texture */}
                            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] mix-blend-multiply" />

                            <div className={`w-full h-full border-2 border-double ${stamp.color.split(' ')[1]} rounded-sm flex flex-col items-center justify-center opacity-80 mix-blend-multiply`}>
                                <span className="text-4xl mb-1 filter drop-shadow-sm">{stamp.icon}</span>
                                <span className={`text-[9px] font-bold uppercase tracking-widest ${stamp.color.split(' ')[0]}`}>
                                    {stamp.title}
                                </span>
                                <span className="text-[8px] text-gray-500 font-mono mt-0.5">{stamp.date}</span>
                            </div>

                            {/* Tooltip */}
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-black/90 px-3 py-2 rounded-lg text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none shadow-xl border border-white/10">
                                {stamp.desc}
                                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/90 rotate-45 border-l border-t border-white/10" />
                            </div>
                        </motion.div>
                    ))}

                    {/* Empty Slots */}
                    {[1, 2, 3].map(n => (
                        <div key={`empty-${n}`} className="aspect-square rounded-sm border-2 border-dashed border-white/10 flex items-center justify-center opacity-30">
                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                                <Star className="w-4 h-4 text-white/20" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer info */}
                <div className="absolute bottom-6 w-full text-center px-6">
                    <div className="flex items-center justify-center gap-2 text-amber-500/40 text-xs font-mono border-t border-amber-500/10 pt-4">
                        <Award className="w-3 h-3" />
                        <span>ID: HERO-9402-ESP • VALID WORLDWIDE</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
