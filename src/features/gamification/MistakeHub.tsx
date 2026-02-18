import { motion, AnimatePresence } from 'framer-motion';
import { Hammer, X, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';


// Mock data for mistakes
const MOCK_MISTAKES = [
    { id: 1, type: 'grammar', question: 'Yo ___ (ser) de Madrid.', answer: 'soy', attempt: 'es' },
    { id: 2, type: 'vocab', question: 'Apple in Spanish is ___', answer: 'manzana', attempt: 'naranja' },
    { id: 3, type: 'grammar', question: 'Ellos ___ (tener) un gato.', answer: 'tienen', attempt: 'tiene' },
];

interface MistakeHubProps {
    onClose: () => void;
}

export function MistakeHub({ onClose }: MistakeHubProps) {
    const [mistakes, setMistakes] = useState(MOCK_MISTAKES);
    const [fixedCount, setFixedCount] = useState(0);

    const handleFix = (id: number) => {
        // Simulate fixing animation
        setMistakes(prev => prev.filter(m => m.id !== id));
        setFixedCount(c => c + 1);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-2xl bg-[#0F0F13]/80 border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-brand-purple/20 flex flex-col max-h-[85vh] relative"
            >
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-lg bg-brand-purple/10 blur-[100px] pointer-events-none" />

                {/* Header */}
                <div className="relative p-6 flex justify-between items-center border-b border-white/5 z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500/20 to-purple-600/20 flex items-center justify-center border border-white/10 shadow-inner">
                            <Hammer className="w-7 h-7 text-red-400 drop-shadow-md" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-white tracking-tight">Mistake Hub</h2>
                            <p className="text-gray-400 text-sm font-medium">Repair your knowledge, reclaim your power.</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/5 group"
                    >
                        <X className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    </button>
                </div>

                {/* Content */}
                <div className="relative flex-1 overflow-y-auto p-6 space-y-4 z-10 custom-scrollbar">
                    <AnimatePresence mode="popLayout">
                        {mistakes.length > 0 ? (
                            mistakes.map((mistake) => (
                                <motion.div
                                    key={mistake.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
                                    className="group relative p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-pink/30 hover:bg-white/10 transition-all duration-300"
                                >
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${mistake.type === 'grammar' ? 'bg-blue-500/20 text-blue-300' : 'bg-amber-500/20 text-amber-300'
                                                    }`}>
                                                    {mistake.type}
                                                </span>
                                            </div>
                                            <p className="text-xl text-white font-medium mb-3">{mistake.question}</p>

                                            <div className="flex items-center gap-3 text-sm bg-black/20 p-2 rounded-lg w-fit">
                                                <div className="flex items-center gap-1.5 text-red-400 opacity-80">
                                                    <X className="w-3 h-3" />
                                                    <span className="line-through">{mistake.attempt}</span>
                                                </div>
                                                <span className="text-gray-600">→</span>
                                                <div className="flex items-center gap-1.5 text-green-400 font-bold">
                                                    <CheckCircle2 className="w-3 h-3" />
                                                    <span>{mistake.answer}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleFix(mistake.id)}
                                            className="px-4 py-2 rounded-xl bg-brand-purple text-white font-bold text-sm shadow-lg shadow-brand-purple/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                                        >
                                            <RefreshCw className="w-4 h-4" />
                                            Fix It
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="flex flex-col items-center justify-center py-20 text-center"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full" />
                                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-6 shadow-2xl shadow-green-900/50">
                                        <CheckCircle2 className="w-12 h-12 text-white" />
                                    </div>
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-2">Perfection!</h3>
                                <p className="text-gray-400 max-w-xs mx-auto mb-8">You've repaired all your broken knowledge fragments.</p>
                                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-brand-pink font-bold">
                                    <span className="text-xl">✨</span>
                                    <span>+{fixedCount * 10} XP Recovered</span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
}
