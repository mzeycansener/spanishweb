import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

// Images located in: src/assets/culture/
import imgGallery1 from '../../assets/culture/gallery-1.jpg?url';
import imgGallery2 from '../../assets/culture/gallery-2.jpg?url';
import imgGallery3 from '../../assets/culture/gallery-3.jpg?url';
import imgGallery4 from '../../assets/culture/gallery-4.jpg?url';

const IMAGES = [
    {
        id: 1,
        url: imgGallery1, // Flamenco
        title: "Flamenco in Motion",
        location: "Seville",
        description: "A dancer in a red dress performs forcefully in a dim traditional 'tablao'."
    },
    {
        id: 2,
        url: imgGallery2, // Paella
        title: "Sunday Paella",
        location: "Valencia",
        description: "A massive pan of traditional Paella cooking outdoors over an open wood fire."
    },
    {
        id: 3,
        url: imgGallery3, // Gran Via
        title: "Madrid Metropolis",
        location: "Madrid",
        description: "The Metropolis Building on the corner of Gran Vía, topped with its winged victory statue."
    },
    {
        id: 4,
        url: imgGallery4, // La Concha
        title: "La Concha Bay",
        location: "San Sebastián",
        description: "The pristine crescent-shaped beach framed by Mount Urgull and Mount Igueldo."
    }
];

export function ExpandableGallery() {
    const [activeId, setActiveId] = useState<number | null>(1); // Default first one expanded

    return (
        <div className="w-full max-w-7xl mx-auto h-[500px] flex gap-4">
            {IMAGES.map((img) => (
                <motion.div
                    key={img.id}
                    layout
                    onClick={() => setActiveId(img.id)}
                    className={cn(
                        "relative h-full rounded-3xl overflow-hidden cursor-pointer shadow-lg transition-all duration-500 ease-in-out",
                        activeId === img.id ? "flex-[3]" : "flex-[1] hover:flex-[1.2]"
                    )}
                >
                    <img
                        src={img.url}
                        alt={img.title}
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Overlay - Darker when not active */}
                    <div className={cn(
                        "absolute inset-0 bg-black/20 transition-colors duration-500",
                        activeId !== img.id ? "bg-black/50 hover:bg-black/40" : ""
                    )} />

                    {/* Content - Only visible when active */}
                    <div className={cn(
                        "absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end transition-opacity duration-500",
                        activeId === img.id ? "opacity-100" : "opacity-0"
                    )}>
                        <span className="text-brand-pink text-xs uppercase font-bold tracking-widest mb-2">{img.location}</span>
                        <h3 className="text-3xl font-bold text-white mb-2">{img.title}</h3>
                        <p className="text-gray-300">{img.description}</p>
                    </div>

                    {/* Vertical Text when collapsed */}
                    <div className={cn(
                        "absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap -rotate-90 origin-center transition-opacity duration-500",
                        activeId === img.id ? "opacity-0 pointer-events-none" : "opacity-100"
                    )}>
                        <span className="text-2xl font-bold text-white/80 tracking-wide uppercase shadow-black drop-shadow-md">{img.title}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
