import { ElegantCarousel } from "../ui/elegant-carousel";
import { ExpandableGallery } from "../ui/gallery-animation";
import { Testimonials } from "../ui/testimonials";
import { motion } from "framer-motion";

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg">
                {title}
            </h2>
            {subtitle && (
                <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                    {subtitle}
                </p>
            )}
            <div className="w-24 h-1.5 bg-gradient-to-r from-brand-pink to-brand-purple mx-auto mt-6 rounded-full" />
        </motion.div>
    );
}

interface CultureSectionProps {
    onBack: () => void;
}

export function CultureSection({ onBack }: CultureSectionProps) {
    return (
        <motion.section
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-neutral-950 overflow-y-auto"
        >
            {/* Back Button */}
            <div className="absolute top-6 left-6 z-50">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all group"
                >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    <span>Back to Home</span>
                </button>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-purple/40 via-brand-dark to-brand-dark" />

            <div className="container mx-auto px-4 py-24 relative z-10 space-y-32">

                {/* 1. Carousel Section */}
                <div>
                    <SectionHeader
                        title="Discover the Spirit of Spain"
                        subtitle="Immerse yourself in the rich tapestry of Andalusian history, urban energy, and coastal serenity."
                    />
                    <ElegantCarousel />
                </div>

                {/* 2. Gallery Section */}
                <div>
                    <SectionHeader
                        title="Life Through a Lens"
                        subtitle="Visualizing your future experiences. From the vineyards of La Rioja to the art of Barcelona."
                    />
                    <ExpandableGallery />
                </div>

                {/* 3. Testimonials Section */}
                <div>
                    <SectionHeader
                        title="Voices of the Community"
                        subtitle="Join thousands of learners who have transformed their lives with Antigravity."
                    />
                    <Testimonials />
                </div>

                {/* Bottom Back Button for convenience */}
                <div className="flex justify-center pt-16 pb-8">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 px-8 py-4 bg-brand-primary text-white font-bold rounded-full hover:scale-105 transition-all shadow-lg shadow-brand-primary/30"
                    >
                        Return to Home Page
                    </button>
                </div>

            </div>
        </motion.section>
    );
}
