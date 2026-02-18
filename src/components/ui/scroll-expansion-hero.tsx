import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ScrollExpandMediaProps {
    src: string;
    title: string;
    subtitle: string;
    scrollPrompt?: string;
    isVideo?: boolean;
}

export function ScrollExpandMedia({
    src,
    title,
    subtitle,
    scrollPrompt = "Scroll to Interact",
    isVideo = false
}: ScrollExpandMediaProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress relative to this container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Animations based on scroll
    const width = useTransform(scrollYProgress, [0, 0.3], ["80%", "100%"]);
    const height = useTransform(scrollYProgress, [0, 0.3], ["60vh", "100vh"]);
    const borderRadius = useTransform(scrollYProgress, [0, 0.3], ["2rem", "0rem"]);
    // const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
    // const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div ref={containerRef} className="h-[200vh] relative bg-background">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

                {/* Expanding Media Container */}
                <motion.div
                    style={{ width, height, borderRadius }}
                    className="relative shadow-2xl overflow-hidden z-10"
                >
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-black/40 z-10" />

                    {/* Image or Video */}
                    {isVideo ? (
                        <video
                            src={src}
                            className="w-full h-full object-cover"
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    ) : (
                        <img
                            src={src}
                            alt="Hero Background"
                            className="w-full h-full object-cover"
                        />
                    )}

                    {/* Centered Content */}
                    <motion.div
                        style={{ opacity: textOpacity, y: titleY }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-white z-20 text-center px-4"
                    >
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-5xl md:text-8xl font-extrabold tracking-tight mb-4 text-shadow-lg"
                        >
                            {title}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-xl md:text-3xl font-light tracking-widest uppercase"
                        >
                            {subtitle}
                        </motion.p>
                    </motion.div>

                    {/* Scroll Prompt */}
                    <motion.div
                        style={{ opacity: textOpacity }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/80"
                    >
                        <span className="text-sm font-mono uppercase tracking-widest">{scrollPrompt}</span>
                        <ChevronDown className="w-6 h-6 animate-bounce" />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
