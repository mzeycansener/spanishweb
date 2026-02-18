import React from "react";
// import { motion } from "framer-motion"; // Unused for now
import { Volume2 } from "lucide-react";
import { cn } from "../../lib/utils";
// Removed unused Button import to avoid errors

interface VocabularyCardProps {
    word: string;
    translation: string; // Used for context or alt text if needed on front, but primarily for back
    level?: string;
    category?: string;
    pronunciation?: string;
    gender?: string;
    type?: string;
    imageUrl: string;
    audioUrl?: string; // Optional for now
    onPlayAudio?: (e: React.MouseEvent) => void;
    className?: string;
}

export function VocabularyCard({
    word,
    translation,
    level = "A1",
    category = "General",
    pronunciation = "/.../",
    gender = "Neutral",
    type = "Noun",
    imageUrl,
    onPlayAudio,
    className
}: VocabularyCardProps) {
    return (
        <div className={cn("relative w-full h-full overflow-hidden rounded-3xl bg-brand-dark shadow-xl group", className)}>
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={imageUrl}
                    alt={word}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay - adjusted for better text visibility without muddying the image */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent opacity-90" />
            </div>

            {/* Content Container */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {/* Top Tags */}
                <div className="absolute top-6 left-6 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                        {category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-brand-pink/80 backdrop-blur-md text-xs font-bold text-white uppercase tracking-wider">
                        {level}
                    </span>
                </div>

                {/* Main Text */}
                <div className="mb-6">
                    <h2 className="text-4xl font-extrabold text-white mb-1 tracking-tight drop-shadow-lg">
                        {word}
                    </h2>
                    <p className="text-lg text-gray-300 font-medium italic opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                        {translation}
                    </p>
                </div>

                {/* Stats / Actions Row */}
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                    {/* Stats */}
                    <div className="flex gap-6 text-sm">
                        <div className="flex flex-col">
                            <span className="text-gray-400 text-[10px] uppercase tracking-wider">Pronunciation</span>
                            <span className="text-white font-mono">{pronunciation}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-400 text-[10px] uppercase tracking-wider">Type</span>
                            <span className="text-brand-pink font-bold">{gender} {type}</span>
                        </div>
                    </div>

                    {/* Audio Button */}
                    <button
                        onClick={onPlayAudio}
                        className="w-12 h-12 rounded-full bg-white/10 hover:bg-brand-pink backdrop-blur-md flex items-center justify-center border border-white/20 transition-all hover:scale-110 group/btn"
                    >
                        <Volume2 className="w-5 h-5 text-white group-hover/btn:animate-pulse" />
                    </button>
                </div>
            </div>
        </div>
    );
}
