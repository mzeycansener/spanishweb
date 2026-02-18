import { motion } from 'framer-motion';
import { Settings, Volume2, Moon, Bell } from 'lucide-react';

export function SettingsView() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 text-white max-w-2xl mx-auto"
        >
            <h2 className="text-4xl font-extrabold mb-8 flex items-center gap-4">
                <Settings className="w-10 h-10 text-gray-400" />
                Settings
            </h2>

            <div className="space-y-6">
                {[
                    { icon: Volume2, label: "Sound Effects", toggle: true },
                    { icon: Moon, label: "Dark Mode", toggle: true },
                    { icon: Bell, label: "Daily Reminders", toggle: false },
                ].map((item, i) => (
                    <div key={i} className="bg-white/5 p-6 rounded-2xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <item.icon className="w-6 h-6 text-gray-400" />
                            <span className="font-bold text-lg">{item.label}</span>
                        </div>
                        <div className={`w-14 h-8 rounded-full relative ${item.toggle ? 'bg-brand-pink' : 'bg-gray-600'}`}>
                            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${item.toggle ? 'left-7' : 'left-1'}`} />
                        </div>
                    </div>
                ))}

                <button className="w-full py-4 text-red-400 font-bold hover:bg-white/5 rounded-xl transition-colors">
                    Sign Out
                </button>
            </div>
        </motion.div>
    );
}
