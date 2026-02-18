import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, ArrowRight, BookOpen, Layers, GraduationCap, ArrowLeft } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Quiz } from '../../components/ui/Quiz';
import { Flashcard } from '../../components/ui/Flashcard';
import { Mascot } from '../../components/ui/Mascot';

// Types aligned with new JSON structure
interface LessonStep {
    id: string;
    type: 'flashcard' | 'quiz' | 'dialogue';
    content: any;
}

export interface Unit {
    unit_id: number;
    title: string;
    visual_theme?: string;
    cefr_level: string;
    lessons?: LessonStep[];
    position: { x: number, y: number };
}

interface UnitViewProps {
    unit: Unit;
    onClose: () => void;
    onComplete: () => void;
}

type ViewMode = 'menu' | 'flashcard' | 'dialogue' | 'quiz';

export function UnitView({ unit, onClose, onComplete }: UnitViewProps) {
    const [mode, setMode] = useState<ViewMode>('menu');
    const [subStepIndex, setSubStepIndex] = useState(0);
    const [moduleCompleted, setModuleCompleted] = useState(false);

    // Filter content based on active mode
    const steps = (unit.lessons || []).filter(l => {
        if (mode === 'menu') return false;
        return l.type === mode;
    });

    const currentStep = steps[subStepIndex];

    const startModule = (targetMode: ViewMode) => {
        setMode(targetMode);
        setSubStepIndex(0);
        setModuleCompleted(false);
    };

    const handleBackToMenu = () => {
        setMode('menu');
        setModuleCompleted(false);
    };

    const handleNext = () => {
        if (subStepIndex < steps.length - 1) {
            setSubStepIndex(subStepIndex + 1);
        } else {
            setModuleCompleted(true);
            // Only unlock the next unit if the Final Test (quiz) is passed
            if (mode === 'quiz') {
                onComplete();
            }
        }
    };

    // --- DATA & ASSETS ---
    const VOCAB_IMAGES: Record<string, string> = {
        "Manzana": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=800", // Apple
        "Pan": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800", // Bread
        "Agua": "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800", // Water
        "Gato": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800", // Cat
        "Perro": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800", // Dog
        "Libro": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800", // Book
        "Casa": "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800", // House

        // Context-Specific Mappings
        "Hola": "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800", // Friends waving/hanging out
        "Buenos días": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800", // Morning coffee & sunlight
        "Las Patatas Bravas": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800", // Delicious fried food/tapas vibe

        // Fallback generic Spain image
        "default": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&q=80&w=800"
    };

    // --- RENDERERS ---

    const renderMenu = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {/* Vocabulary Card */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startModule('flashcard')}
                className="bg-brand-purple/20 border-2 border-brand-purple/50 p-6 rounded-3xl flex flex-col items-center gap-4 hover:bg-brand-purple/30 transition-colors group"
            >
                <div className="w-20 h-20 bg-brand-purple rounded-full flex items-center justify-center shadow-lg group-hover:shadow-neon">
                    <Layers className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Vocabulary</h3>
                <p className="text-gray-400 text-sm text-center">Learn new words with interactive flashcards.</p>
            </motion.button>

            {/* Grammar/Dialogue Card */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startModule('dialogue')}
                className="bg-blue-500/20 border-2 border-blue-500/50 p-6 rounded-3xl flex flex-col items-center gap-4 hover:bg-blue-500/30 transition-colors group"
            >
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-blue-500/50">
                    <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Grammar & Story</h3>
                <p className="text-gray-400 text-sm text-center">See the language in action with real dialogues.</p>
            </motion.button>

            {/* Test Card */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startModule('quiz')}
                className="bg-brand-pink/20 border-2 border-brand-pink/50 p-6 rounded-3xl flex flex-col items-center gap-4 hover:bg-brand-pink/30 transition-colors group relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-20 h-20 bg-brand-pink rounded-full flex items-center justify-center shadow-lg group-hover:shadow-neon">
                    <GraduationCap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Final Test</h3>
                <p className="text-gray-400 text-sm text-center">Pass this quiz to unlock the next unit!</p>
            </motion.button>
        </div>
    );

    const renderCompleted = () => (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <Trophy className="w-32 h-32 text-yellow-400 mb-6 animate-bounce" />
            <h2 className="text-3xl font-bold text-white mb-2">Module Complete!</h2>
            <p className="text-gray-300 mb-8">
                {mode === 'quiz' ? "You've passed the test and unlocked the next unit!" : "Great job! Try another module or take the test."}
            </p>
            <div className="flex gap-4">
                <button
                    onClick={handleBackToMenu}
                    className="px-8 py-3 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-colors"
                >
                    Back to Menu
                </button>
                {mode === 'quiz' && (
                    <button
                        onClick={onClose}
                        className="px-8 py-3 rounded-xl bg-brand-pink text-white font-bold shadow-neon hover:scale-105 transition-transform"
                    >
                        Continue Journey
                    </button>
                )}
            </div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] bg-brand-dark/95 flex flex-col"
        >
            {/* Header */}
            <div className="flex flex-col p-6 max-w-6xl mx-auto w-full h-full relative">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-4">
                        {mode !== 'menu' && (
                            <button onClick={handleBackToMenu} className="p-2 hover:bg-white/10 rounded-full text-white">
                                <ArrowLeft className="w-6 h-6" />
                            </button>
                        )}
                        <div>
                            <span className="text-gray-500 font-mono text-xs uppercase tracking-widest block">{unit.title}</span>
                            <span className="text-white font-bold text-xl capitalize">{mode === 'menu' ? 'Dashboard' : mode}</span>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Progress Bar (Only inside a module) */}
                {mode !== 'menu' && !moduleCompleted && (
                    <div className="h-2 bg-gray-800 w-full mb-8 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-brand-pink"
                            initial={{ width: 0 }}
                            animate={{ width: `${((subStepIndex + 1) / steps.length) * 100}%` }}
                        />
                    </div>
                )}

                {/* Content Area */}
                <div className="flex-1 relative overflow-y-auto">
                    <AnimatePresence mode="wait">
                        {mode === 'menu' ? (
                            <motion.div
                                key="menu"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="h-full flex flex-col justify-center"
                            >
                                <div className="text-center mb-8">
                                    <h2 className="text-4xl font-extrabold text-white mb-4">Welcome to {unit.visual_theme || "Class"}</h2>
                                    <p className="text-xl text-gray-300">Choose an activity to start learning.</p>
                                </div>
                                {renderMenu()}
                            </motion.div>
                        ) : moduleCompleted ? (
                            <motion.div
                                key="completed"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="h-full flex items-center justify-center"
                            >
                                {renderCompleted()}
                            </motion.div>
                        ) : (
                            <motion.div
                                key={`${mode}-${subStepIndex}`}
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: -50, opacity: 0 }}
                                className="w-full h-full flex items-center justify-center"
                            >
                                {/* Render Step based on Type */}
                                {steps.length === 0 ? (
                                    <div className="text-center text-gray-400">
                                        <p>No content available for this section yet.</p>
                                        <button onClick={handleBackToMenu} className="mt-4 text-brand-pink underline">Go Back</button>
                                    </div>
                                ) : (
                                    <>
                                        {currentStep?.type === 'flashcard' && (
                                            <Flashcard
                                                {...currentStep.content}
                                                // Inject rich mock data for visuals
                                                imageUrl={VOCAB_IMAGES[currentStep.content.term] || VOCAB_IMAGES["default"]}
                                                pronunciation={`/${currentStep.content.term.toLowerCase()}/`}
                                                gender={["Manzana", "Casa", "Agua"].includes(currentStep.content.term) ? "Fem" : "Masc"}
                                                type="Noun"
                                                onNext={handleNext}
                                            />
                                        )}

                                        {currentStep?.type === 'quiz' && (
                                            <Quiz
                                                {...currentStep.content}
                                                correctAnswerIndex={currentStep.content.correct_answer}
                                                onComplete={(success) => {
                                                    if (success) handleNext();
                                                }}
                                            />
                                        )}

                                        {currentStep?.type === 'dialogue' && (
                                            <div className="w-full max-w-2xl mx-auto space-y-6 pb-20">
                                                {currentStep.content.lines.map((line: any, i: number) => (
                                                    <div key={i} className={cn("flex gap-4", line.speaker === 'User' ? "flex-row-reverse" : "")}>
                                                        <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center shrink-0 border-2 border-white/10">
                                                            {line.speaker[0]}
                                                        </div>
                                                        <div className={cn(
                                                            "p-4 rounded-2xl max-w-[80%]",
                                                            line.speaker === 'User' ? "bg-brand-purple/50 text-right" : "bg-white/10"
                                                        )}>
                                                            <p className="text-white text-lg font-medium">{line.text}</p>
                                                            <p className="text-gray-400 text-sm mt-1">{line.translation}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                                <div className="flex justify-center pt-8">
                                                    <button onClick={handleNext} className="px-8 py-3 bg-brand-pink text-white rounded-full font-bold flex items-center gap-2 shadow-neon hover:scale-105 transition-transform">
                                                        Continue <ArrowRight className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Mascot helper */}
            <div className="absolute bottom-8 left-8 hidden md:block pointer-events-none">
                <Mascot
                    variant={mode === 'menu' ? 'happy' : 'idle'}
                    message={mode === 'menu' ? 'Pick a path!' : 'Keep going!'}
                />
            </div>
        </motion.div>
    );
}
