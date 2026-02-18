import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import curriculumData from '../../data/curriculum.json';
import { Lock, Star, Check } from 'lucide-react';

interface CurriculumMapProps {
    currentUnitId: number;
    onUnitClick: (unit: typeof curriculumData[0]) => void;
}

export function CurriculumMap({ currentUnitId, onUnitClick }: CurriculumMapProps) {
    return (
        <div className="relative w-full min-h-[800px] bg-brand-dark/30 rounded-3xl overflow-hidden p-8 shadow-glass">
            {/* Background Decorations */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Path connecting units - simplified bezier for demo */}
                    <path d="M10,80 Q30,85 30,70 T50,60 T70,50 T80,40 T60,30 T40,25 T20,35 T10,50 T30,55 T50,45 T70,35 T85,25 T65,15 T45,5"
                        fill="none" stroke="url(#gradientPath)" strokeWidth="0.5" strokeDasharray="1 1" />
                    <defs>
                        <linearGradient id="gradientPath" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#667eea" />
                            <stop offset="100%" stopColor="#764ba2" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {curriculumData.map((unit) => {
                const isCompleted = unit.unit_id < currentUnitId;
                const isCurrent = unit.unit_id === currentUnitId;
                // Allow clicking current, completed, and next few units for demo purposes
                const isLocked = unit.unit_id > currentUnitId + 2;

                return (
                    <motion.div
                        key={unit.unit_id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: unit.unit_id * 0.1, type: "spring" }}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                            left: `${unit.position.x}%`,
                            top: `${unit.position.y}%`
                        }}
                    >
                        <div
                            className={cn("relative group", !isLocked && "cursor-pointer")}
                            onClick={() => !isLocked && onUnitClick(unit)}
                        >
                            {/* Tooltip */}
                            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-48 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                                <h4 className="font-bold text-gray-800 text-sm">{unit.title}</h4>
                                <p className="text-xs text-brand-purple font-semibold">{unit.cefr_level}</p>
                            </div>

                            {/* Node Circle */}
                            <div className={cn(
                                "w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-lg transition-transform",
                                !isLocked && "hover:scale-110",
                                isCompleted ? "bg-brand-purple border-brand-pink text-white" :
                                    isCurrent ? "bg-white border-brand-pink text-brand-purple ring-4 ring-brand-pink/30 animate-pulse" :
                                        "bg-gray-800 border-gray-600 text-gray-500"
                            )}>
                                {isCompleted ? <Check className="w-8 h-8" /> :
                                    isCurrent ? <Star className="w-8 h-8 fill-current" /> :
                                        <Lock className="w-6 h-6" />}
                            </div>

                            {/* Level Badge below */}
                            {isCurrent && (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-pink text-white text-xs font-bold px-2 py-1 rounded-full animate-bounce">
                                    START
                                </div>
                            )}
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
