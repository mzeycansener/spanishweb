import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

// Community Success Stories
const TESTIMONIALS = [
    {
        id: 1,
        name: "Elena Rodriguez",
        role: "Expat in Valencia",
        quote: "I moved to Valencia for work and was lost. Antigravity helped me order my first Paella in Spanish within 2 weeks!",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
        stars: 5
    },
    {
        id: 2,
        name: "Marcus Chen",
        role: "Comp Sci Student",
        quote: "The gamification is insane. I'm addicted to the 'Arena' mode. Finally, grammar that doesn't feel like homework.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
        stars: 5
    },
    {
        id: 3,
        name: "Sarah Miller",
        role: "Digital Nomad",
        quote: "Conversational AI makes me feel like I have a tutor in my pocket. My accent has improved drastically.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
        stars: 5
    }
];

export function Testimonials() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {TESTIMONIALS.map((user, index) => (
                <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group"
                >
                    {/* Quote Icon */}
                    <div className="absolute -top-4 -left-4 bg-brand-pink p-3 rounded-xl shadow-neon rotate-3 group-hover:-rotate-3 transition-transform">
                        <Quote className="w-6 h-6 text-white fill-white" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6 text-yellow-400">
                        {[...Array(user.stars)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                    </div>

                    {/* Quote */}
                    <p className="text-gray-300 italic mb-8 min-h-[80px] leading-relaxed">
                        "{user.quote}"
                    </p>

                    {/* User Info */}
                    <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                        <img
                            src={user.image}
                            alt={user.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-brand-purple"
                        />
                        <div>
                            <h4 className="text-white font-bold">{user.name}</h4>
                            <p className="text-brand-pink text-xs uppercase tracking-wider font-medium">{user.role}</p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
