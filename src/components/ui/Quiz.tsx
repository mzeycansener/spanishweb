import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface QuizProps {
    question: string;
    options: string[];
    correctAnswerIndex: number; // 0-based
    onComplete: (success: boolean) => void;
}

export function Quiz({ question, options, correctAnswerIndex, onComplete }: QuizProps) {
    const [selected, setSelected] = useState<number | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const handleSelect = (index: number) => {
        if (submitted) return;
        setSelected(index);
    };

    const handleSubmit = () => {
        if (selected === null) return;
        setSubmitted(true);
        const isCorrect = selected === correctAnswerIndex;

        // Delay completion to show animation
        setTimeout(() => {
            onComplete(isCorrect);
        }, 1500);
    };

    return (
        <div className="w-full max-w-lg mx-auto">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">{question}</h3>

            <div className="space-y-4">
                {options.map((option, idx) => {
                    let statusColor = "bg-white/10 border-white/20 hover:bg-white/20";
                    if (submitted) {
                        if (idx === correctAnswerIndex) statusColor = "bg-green-500/20 border-green-500 text-green-200";
                        else if (idx === selected) statusColor = "bg-red-500/20 border-red-500 text-red-200";
                        else statusColor = "bg-white/5 border-transparent opacity-50";
                    } else if (selected === idx) {
                        statusColor = "bg-brand-purple/40 border-brand-pink ring-2 ring-brand-pink/50";
                    }

                    return (
                        <motion.button
                            key={idx}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSelect(idx)}
                            className={cn(
                                "w-full p-4 rounded-xl border-2 text-left font-medium text-lg transition-all flex justify-between items-center group",
                                statusColor
                            )}
                        >
                            <span className="text-white group-hover:text-brand-pink transition-colors">{option}</span>
                            {submitted && idx === correctAnswerIndex && <Check className="w-6 h-6 text-green-400" />}
                            {submitted && idx === selected && idx !== correctAnswerIndex && <X className="w-6 h-6 text-red-400" />}
                        </motion.button>
                    );
                })}
            </div>

            <div className="mt-8 flex justify-center">
                <button
                    onClick={handleSubmit}
                    disabled={selected === null || submitted}
                    className={cn(
                        "px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all",
                        selected === null || submitted
                            ? "bg-gray-600 text-gray-400 cursor-not-allowed hidden" // Hide if not actionable 
                            : "bg-brand-pink text-white hover:scale-105 hover:shadow-neon"
                    )}
                >
                    Check Answer
                </button>
            </div>
        </div>
    );
}
