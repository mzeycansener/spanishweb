import { Github, Twitter, Instagram, Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="relative z-10 w-full mt-20 pt-12 pb-8 px-6 md:px-12 border-t border-stone-200 bg-white/40 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-pink mb-4">
                            Spanish Hero
                        </h3>
                        <p className="text-stone-500 text-sm leading-relaxed max-w-sm">
                            The most immersive way to learn Spanish. Forget boring drills—live the language through gamified missions, AI conversation, and cultural exploration.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-brand-dark mb-6">Explore</h4>
                        <ul className="space-y-3 text-sm text-stone-500">
                            <li><a href="#" className="hover:text-brand-purple transition-colors">Curriculum</a></li>
                            <li><a href="#" className="hover:text-brand-purple transition-colors">Methodology</a></li>
                            <li><a href="#" className="hover:text-brand-purple transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-brand-purple transition-colors">Community</a></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h4 className="font-bold text-brand-dark mb-6">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-brand-purple hover:text-white hover:border-brand-purple transition-all shadow-sm">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-brand-pink hover:text-white hover:border-brand-pink transition-all shadow-sm">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all shadow-sm">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-400">
                    <p>&copy; {(new Date()).getFullYear()} Spanish Hero. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart className="w-3 h-3 text-brand-purple fill-current" /> for learners everywhere.
                    </p>
                </div>
            </div>
        </footer>
    );
}
