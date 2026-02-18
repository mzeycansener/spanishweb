import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { cn } from "../../lib/utils";

// Spanish Culture Data (Manual Image Source)
// Images located in: src/assets/culture/
import imgCarousel1 from '../../assets/culture/carousel-1.jpg?url';
import imgCarousel2 from '../../assets/culture/carousel-2.jpg?url';
import imgCarousel3 from '../../assets/culture/carousel-3.jpg?url';
import imgCarousel4 from '../../assets/culture/carousel-4.jpg?url';

const SLIDES = [
    {
        id: 1,
        title: "Granada's Crown Jewel",
        subtitle: "Patio de los Leones",
        description: "The famous Court of the Lions in the Alhambra, featuring its iconic white marble fountain supported by twelve distinct lions, surrounded by 124 slender columns.",
        image: imgCarousel1,
        accent: "#D4A955" // Gold
    },
    {
        id: 2,
        title: "Gaudí's Vision",
        subtitle: "Park Güell, Barcelona",
        description: "The serpentine mosaic bench at Park Güell, covered in colorful 'trencadís' tiles, offering a panoramic view over the city of Barcelona towards the Mediterranean Sea.",
        image: imgCarousel2,
        accent: "#3B82F6" // Blue
    },
    {
        id: 3,
        title: "Architectural Wonder",
        subtitle: "Mezquita of Córdoba",
        description: "The endless forest of columns inside the Great Mosque of Córdoba, famous for its double arches made of alternating red brick and white stone voussoirs.",
        image: imgCarousel3,
        accent: "#B45309" // Ochre
    },
    {
        id: 4,
        title: "Roman Legacy",
        subtitle: "Aqueduct of Segovia",
        description: "The incredibly preserved Roman Aqueduct of Segovia, featuring double tiers of granite arches towering over the Azoguejo square under a bright Spanish sky.",
        image: imgCarousel4,
        accent: "#78350F" // Stone/Brown
    }
];

export function ElegantCarousel() {
    const [activeSlide, setActiveSlide] = useState(0);

    // Auto-play
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    const prevSlide = () => setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

    return (
        <div className="relative w-full h-[600px] overflow-hidden rounded-3xl shadow-2xl mx-auto max-w-7xl group">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                >
                    {/* Background Image */}
                    <img
                        src={SLIDES[activeSlide].image}
                        alt={SLIDES[activeSlide].title}
                        className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 z-10">
                <motion.div
                    key={`text-${activeSlide}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl"
                >
                    <div className="flex items-center gap-2 mb-4 text-white/80 uppercase tracking-widest text-sm font-medium">
                        <MapPin className="w-4 h-4" style={{ color: SLIDES[activeSlide].accent }} />
                        <span>{SLIDES[activeSlide].subtitle}</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        {SLIDES[activeSlide].title}
                        <span className="block h-1.5 w-24 mt-4 rounded-full" style={{ backgroundColor: SLIDES[activeSlide].accent }} />
                    </h2>

                    <p className="text-lg text-gray-200 leading-relaxed font-light">
                        {SLIDES[activeSlide].description}
                    </p>
                </motion.div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-8 right-8 flex gap-4 z-20">
                <button
                    onClick={prevSlide}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Progress Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {SLIDES.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveSlide(index)}
                        className={cn(
                            "w-2 h-2 rounded-full transition-all duration-300",
                            index === activeSlide
                                ? "w-8 bg-white"
                                : "bg-white/30 hover:bg-white/50"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}
