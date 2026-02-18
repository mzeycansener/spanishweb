import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

// Card Data
const CARDS = [
    {
        id: 1,
        title: "Ruta Principal",
        subtitle: "Main Path",
        description: "Zero to Hero. Your structured roadmap to reach B1 level in just 8 weeks.",
        img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1280&auto=format&fit=crop",
        link: "learn",
        color: "from-brand-purple to-blue-600"
    },
    {
        id: 2,
        title: "Sala de Chat",
        subtitle: "Conversational",
        description: "Don't just read, speak. Real-time voice practice with our AI Agents.",
        img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1280&auto=format&fit=crop",
        link: "chat",
        color: "from-brand-pink to-rose-600"
    },
    {
        id: 3,
        title: "Vida y Cultura",
        subtitle: "Culture",
        description: "More than words. Discover Flamenco, Tapas, and the Spanish way of life.",
        img: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=1280&auto=format&fit=crop",
        link: "culture",
        color: "from-amber-500 to-orange-600"
    },
    {
        id: 4,
        title: "La Arena",
        subtitle: "Gamified Review",
        description: "Challenge yourself. Fast-paced vocabulary games and mistake recovery.",
        img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1280&auto=format&fit=crop",
        link: "arena",
        color: "from-emerald-500 to-green-600"
    }
];

interface FeatureNavigationProps {
    onSectionSelect: (section: string) => void;
}

export function FeatureNavigation({ onSectionSelect }: FeatureNavigationProps) {
    return (
        <div className="relative z-30 bg-background py-20 px-4 md:px-8 -mt-12 rounded-t-[3rem] shadow-[0_-20px_60px_rgba(0,0,0,0.8)] border-t border-white/10">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-extrabold text-white mb-4"
                    >
                        Choose Your <span className="text-brand-pink">Adventure</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Customize your learning style. Stick to the path or explore immersive side-quests.
                    </motion.p>
                </div>

                {/* Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {CARDS.map((card, index) => (
                        <Card
                            key={card.id}
                            card={card}
                            index={index}
                            onClick={() => onSectionSelect(card.link)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function Card({ card, index, onClick }: { card: typeof CARDS[0], index: number, onClick: () => void }) {
    return (
        <motion.div
            onClick={onClick}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative h-[400px] w-full block overflow-hidden rounded-3xl bg-neutral-900 cursor-pointer"
        >
            {/* Background Image with color filter */}
            <div className={cn(
                "absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
            )}>
                <img
                    src={card.img}
                    alt={card.title}
                    className="h-full w-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
            </div>

            {/* Gradient Overlay which changes on hover */}
            <div className={cn(
                "absolute inset-0 z-10 bg-gradient-to-br opacity-80 mix-blend-multiply transition-opacity duration-500",
                card.color,
                "group-hover:opacity-40"
            )} />

            {/* Content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                <h3 className="mb-1 text-xs font-bold uppercase tracking-widest text-white/70">
                    {card.subtitle}
                </h3>
                <h2 className="mb-2 text-3xl font-bold uppercase text-white">
                    {card.title}
                </h2>
                <p className="max-w-md text-white/80 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-4 md:opacity-0">
                    {card.description}
                </p>

                {/* Arrow Icon */}
                <div className="mt-4 flex items-center gap-2 text-white font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 delay-100">
                    <span>Explore</span> <ArrowRight className="w-5 h-5" />
                </div>
            </div>
        </motion.div>
    );
}
