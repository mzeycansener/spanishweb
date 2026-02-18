import { useState } from 'react';
import { Volume2, RotateCw } from 'lucide-react';
import { VocabularyCard } from './vocabulary-card';

interface FlashcardProps {
    term: string;
    definition: string;
    example: string;
    imageUrl?: string;
    pronunciation?: string;
    gender?: string;
    type?: string;
    onNext: () => void;
}

export function Flashcard({
    term,
    definition,
    example,
    imageUrl = "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&q=80&w=800",
    pronunciation = "/.../",
    gender = "Neutral",
    type = "Word",
    onNext
}: FlashcardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    const handlePlayAudio = (e: React.MouseEvent) => {
        e.stopPropagation();
        console.log("Playing audio for:", term);
    };

    return (
        <div className="w-full max-w-md mx-auto flex flex-col items-center">
            {/* 3D Container */}
            <div
                className="relative w-full aspect-[3/4] cursor-pointer group"
                style={{ perspective: "1000px" }}
                onClick={() => setIsFlipped(!isFlipped)}
            >
                {/* Flipper */}
                <div
                    className="w-full h-full relative transition-transform duration-700 ease-in-out"
                    style={{
                        transformStyle: "preserve-3d",
                        transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                    }}
                >
                    {/* Front Face (0deg) */}
                    <div
                        className="absolute inset-0 w-full h-full rounded-3xl shadow-glass overflow-hidden"
                        style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden", // Safari support
                            transform: "rotateY(0deg)"         // Explicit 0deg
                        }}
                    >
                        <VocabularyCard
                            word={term}
                            translation={definition}
                            imageUrl={imageUrl}
                            pronunciation={pronunciation}
                            gender={gender}
                            type={type}
                            onPlayAudio={handlePlayAudio}
                            className="h-full w-full"
                        />
                        <div className="absolute bottom-6 right-6 pointer-events-none animate-pulse">
                            <RotateCw className="w-6 h-6 text-white/50" />
                        </div>
                    </div>

                    {/* Back Face (180deg) */}
                    <div
                        className="absolute inset-0 w-full h-full rounded-3xl bg-brand-dark border-2 border-brand-purple/30 flex flex-col items-center justify-center p-8 shadow-glass text-center overflow-hidden"
                        style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            transform: "rotateY(180deg)" // CRITICAL: This rotates the back face so it looks normal when container is flipped
                        }}
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 bg-brand-purple/5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-purple/20 via-transparent to-transparent pointer-events-none" />

                        <div className="relative z-10 flex flex-col items-center w-full h-full justify-center">
                            {/* Original Word */}
                            <span className="text-xs text-gray-400 font-mono tracking-widest uppercase mb-1">Spanish</span>
                            <h3 className="text-3xl font-extrabold text-white mb-6 drop-shadow-md">{term}</h3>

                            {/* Divider */}
                            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-brand-pink/50 to-transparent rounded-full mb-6" />

                            {/* Meaning */}
                            <span className="text-xs text-gray-400 font-mono tracking-widest uppercase mb-1">Meaning</span>
                            <h4 className="text-2xl font-bold text-brand-pink mb-8">{definition}</h4>

                            {/* Example Section */}
                            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 w-full backdrop-blur-sm relative group-hover:border-brand-pink/30 transition-colors">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-dark px-2 text-[10px] text-brand-pink uppercase font-bold tracking-wider border border-white/10 rounded-full">
                                    Example
                                </div>
                                <p className="text-white italic font-serif text-lg leading-relaxed text-center">
                                    "{example}"
                                </p>
                            </div>
                        </div>

                        {/* Rotation Icon on Back too */}
                        <div className="absolute bottom-6 right-6 pointer-events-none opacity-50">
                            <RotateCw className="w-5 h-5 text-white/30" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="mt-8 flex gap-4">
                <button
                    className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all flex items-center justify-center backdrop-blur-md border border-white/10 hover:scale-105 active:scale-95"
                    onClick={() => console.log('Audio')}
                >
                    <Volume2 className="w-6 h-6" />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onNext();
                        setIsFlipped(false);
                    }}
                    className="px-8 h-14 rounded-full bg-gradient-to-r from-brand-pink to-brand-purple text-white font-bold hover:scale-105 transition-transform shadow-neon flex items-center gap-2"
                >
                    <span>Next Word</span>
                    <RotateCw className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
