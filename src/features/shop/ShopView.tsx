import { motion } from 'framer-motion';
import { Store, ShoppingBag, Zap, Heart } from 'lucide-react';

export function ShopView() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 text-white"
        >
            <header className="mb-12 text-center">
                <div className="w-20 h-20 bg-brand-pink mx-auto rounded-full flex items-center justify-center mb-6 shadow-neon">
                    <Store className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-extrabold mb-2">Item Shop</h2>
                <p className="text-xl text-gray-300">Spend your hard-earned gems!</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: Zap, title: "Streak Freeze", price: 200, desc: "Keep your streak alive for one more day." },
                    { icon: Heart, title: "Health Potion", price: 150, desc: "Refill your health during quizzes." },
                    { icon: ShoppingBag, title: "Mystery Box", price: 500, desc: "Get a random cosmetic item." },
                ].map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-pointer">
                        <item.icon className="w-12 h-12 text-brand-purple mb-4" />
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-400 text-sm mb-4">{item.desc}</p>
                        <button className="mt-auto px-6 py-2 rounded-full bg-brand-pink font-bold shadow-lg">
                            💎 {item.price}
                        </button>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
