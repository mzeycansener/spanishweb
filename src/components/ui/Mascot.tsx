import { motion } from 'framer-motion';

import { cn } from '../../lib/utils';

interface MascotProps {
    variant?: 'idle' | 'happy' | 'thinking' | 'speaking';
    className?: string;
    message?: string;
}

export function Mascot({ variant = 'idle', className, message }: MascotProps) {
    // Simple CSS-based character - A friendly robot/blob

    const variants = {
        idle: {
            y: [0, -10, 0],
            rotate: [0, 2, -2, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const }
        },
        happy: {
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 10, -10, 0],
            transition: { duration: 0.5, repeat: Infinity, repeatType: "mirror" as const }
        },
        thinking: {
            rotate: [0, 15],
            transition: { duration: 1, repeat: Infinity, repeatType: "reverse" as const }
        },
        speaking: {
            scale: [1, 1.05, 1],
            transition: { duration: 0.3, repeat: Infinity }
        }
    };

    return (
        <div className={cn("relative pointer-events-none z-40", className)}>
            {/* Speech Bubble */}
            {message && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-48 bg-white text-gray-800 p-3 rounded-2xl rounded-bl-none shadow-xl border-2 border-brand-purple/20 text-sm font-medium z-50 pointer-events-auto"
                >
                    {message}
                </motion.div>
            )}

            {/* Character body */}
            <motion.div
                variants={variants}
                animate={variant}
                className="w-24 h-24 relative"
            >
                {/* SVG Character */}
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                    <defs>
                        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#667eea" />
                            <stop offset="100%" stopColor="#764ba2" />
                        </linearGradient>
                    </defs>

                    {/* Body */}
                    <path d="M20,60 Q10,30 50,30 Q90,30 80,60 Q75,90 50,90 Q25,90 20,60" fill="url(#bodyGrad)" />

                    {/* Eyes */}
                    <motion.g animate={variant === 'thinking' ? { x: 5 } : { x: 0 }}>
                        <circle cx="35" cy="55" r="5" fill="white" />
                        <circle cx="65" cy="55" r="5" fill="white" />
                        <circle cx="36" cy="54" r="2" fill="black" />
                        <circle cx="66" cy="54" r="2" fill="black" />
                    </motion.g>

                    {/* Mouth */}
                    {variant === 'happy' ? (
                        <path d="M40,70 Q50,80 60,70" fill="transparent" stroke="white" strokeWidth="3" strokeLinecap="round" />
                    ) : variant === 'speaking' ? (
                        <ellipse cx="50" cy="70" rx="5" ry="3" fill="white" />
                    ) : (
                        <path d="M45,70 L55,70" stroke="white" strokeWidth="3" strokeLinecap="round" />
                    )}

                    {/* Antenna */}
                    <path d="M50,30 L50,15" stroke="#764ba2" strokeWidth="3" />
                    <circle cx="50" cy="12" r="4" fill="#FFD700" className={variant === 'thinking' ? 'animate-pulse' : ''} />
                </svg>
            </motion.div>
        </div>
    );
}
