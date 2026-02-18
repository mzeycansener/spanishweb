import { ScrollExpandMedia } from '../ui/scroll-expansion-hero';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export function HeroSection() {
    return (
        <div className="relative bg-background min-h-screen">
            {/* 0. Global Background (User Request) */}
            <div className="fixed inset-0 z-0 top-0 left-0 w-full h-[120vh]">
                <img
                    src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=1920&auto=format&fit=crop"
                    alt="Hero Background"
                    className="w-full h-full object-cover opacity-10 blur-sm scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-background" />
            </div>

            {/* 1. Immersive Scroll Entrace */}
            <ScrollExpandMedia
                src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=1920&auto=format&fit=crop"
                title="Vivir El Español"
                subtitle="Zero to B1 in 8 Weeks"
                scrollPrompt="Desliza para Empezar"
            />

            {/* 2. Transition Content (The "About" Section) */}
            <div className="relative z-20 -mt-[50vh] bg-background pt-32 pb-20 px-6 md:px-12 rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.05)] border-t border-stone-200">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-dark leading-tight">
                                Forget <span className="text-brand-purple">textbooks</span>.<br />
                                Live the language.
                            </h2>
                            <p className="text-xl text-stone-600 mb-8 leading-relaxed">
                                Immerse yourself in real-world scenarios, from ordering Tapas in Barcelona
                                to navigating the Madrid Metro. Our gamified AI agent guides you to fluency
                                through interactive missions, not just boring drills.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-brand-purple text-white rounded-full font-bold text-lg flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-brand-purple/20">
                                    Start Journey <ArrowRight className="w-5 h-5" />
                                </button>
                                <button className="px-8 py-4 bg-white border border-stone-200 text-brand-dark rounded-full font-bold text-lg hover:bg-stone-50 transition-colors">
                                    View Curriculum
                                </button>
                            </div>

                            <div className="mt-12 flex items-center gap-8">
                                <div className="flex -space-x-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                        </div>
                                    ))}
                                    <div className="w-12 h-12 rounded-full border-2 border-white bg-brand-pink flex items-center justify-center text-white font-bold text-xs shadow-sm">
                                        +2k
                                    </div>
                                </div>
                                <div>
                                    <div className="flex text-brand-pink mb-1">
                                        <Star className="w-4 h-4 fill-current" />
                                        <Star className="w-4 h-4 fill-current" />
                                        <Star className="w-4 h-4 fill-current" />
                                        <Star className="w-4 h-4 fill-current" />
                                        <Star className="w-4 h-4 fill-current" />
                                    </div>
                                    <p className="text-sm text-stone-500">Loved by 2,000+ Students</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Bento Grid Visuals */}
                    <div className="relative h-[600px] w-full">
                        {/* Card 1: AI Speech Analysis (Top Right) */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="absolute top-0 right-0 w-[65%] aspect-[4/3] bg-white backdrop-blur-xl border border-stone-100 rounded-3xl overflow-hidden shadow-2xl z-20 group hover:border-brand-purple/30 transition-colors"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-transparent opacity-50" />

                            {/* Content */}
                            <div className="p-6 h-full flex flex-col justify-between relative z-10">
                                <div className="flex justify-between items-start">
                                    <div className="p-3 rounded-2xl bg-stone-50 border border-stone-100">
                                        <div className="flex gap-1 h-6 items-center">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ height: [10, 24, 10] }}
                                                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                                                    className="w-1 bg-brand-pink rounded-full"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-bold border border-green-500/20">
                                        98% Accuracy
                                    </span>
                                </div>

                                <div>
                                    <div className="mb-4 space-y-2">
                                        <div className="flex items-center gap-3">
                                            <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop" className="w-8 h-8 rounded-full border border-stone-200" />
                                            <div className="bg-stone-100 rounded-b-xl rounded-Xr-xl p-3 text-xs text-stone-600">
                                                Hola, ¿cómo estás?
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 flex-row-reverse">
                                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-8 h-8 rounded-full border border-stone-200" />
                                            <div className="bg-brand-purple/10 rounded-b-xl rounded-tl-xl p-3 text-xs text-brand-purple font-medium">
                                                ¡Muy bien! Tu acento es excelente.
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-brand-dark mb-1">AI Speech Coach</h3>
                                    <p className="text-sm text-stone-500">Real-time pronunciation feedback.</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Card 2: Cultural Immersion (Bottom Left) */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="absolute bottom-10 left-0 w-[55%] aspect-square bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] z-30 group hover:scale-[1.02] transition-transform duration-500"
                        >
                            {/* Background Image */}
                            <img
                                src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=800&auto=format&fit=crop"
                                alt="Madrid"
                                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                            <div className="absolute bottom-0 left-0 w-full p-6">
                                <div className="w-12 h-12 bg-brand-pink rounded-full flex items-center justify-center mb-4 text-2xl shadow-lg shadow-brand-pink/30">
                                    🥘
                                </div>
                                <h3 className="text-2xl font-bold text-white leading-tight mb-2">Cultural<br />Immersion</h3>
                                <p className="text-xs text-white/80 font-medium uppercase tracking-wider">
                                    Madrid • Barcelona • Seville
                                </p>
                            </div>
                        </motion.div>

                        {/* Decorative Circle */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square rounded-full border border-stone-200 -z-10 animate-[spin_60s_linear_infinite]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] aspect-square rounded-full border border-stone-200 -z-10 animate-[spin_40s_linear_infinite_reverse]" />
                    </div>
                </div>
            </div>
        </div>
    );
}
