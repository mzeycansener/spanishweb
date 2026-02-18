import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Lock, CheckCircle, Play } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Unit } from '../../features/curriculum/UnitView';

interface UnitWorldMapProps {
    units: Unit[];
    maxUnlockedUnit: number;
    onUnitClick: (unit: Unit) => void;
}

export function UnitWorldMap({ units, maxUnlockedUnit, onUnitClick }: UnitWorldMapProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });
    const requestRef = useRef<number>(0);

    // Sphere constants
    const RADIUS = 300; // Radius of the sphere in pixels

    // Curated images for each unit to ensure quality and relevance
    const UNIT_IMAGES: Record<number, string> = {
        1: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&q=80&w=300", // Madrid
        2: "https://images.unsplash.com/photo-1551024601-564d6dbf4e19?auto=format&fit=crop&q=80&w=300", // Coffee
        3: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=300", // Family
        4: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=300", // City City
        5: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&q=80&w=300", // Tapas
        6: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=300", // Routine
        7: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=300", // Shopping
        8: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?auto=format&fit=crop&q=80&w=300", // Weekend
        9: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=300", // Future/Planning
        10: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=300", // Health
        11: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&q=80&w=300", // Travel
        12: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=300", // Culture
        13: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=300", // Debate
        14: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=300", // Work
        15: "https://images.unsplash.com/photo-1504893594544-8406093fdc83?auto=format&fit=crop&q=80&w=300", // Graduation/Trip
    };

    // Helper to calculate 3D position on sphere
    const getPosition = (_: Unit, i: number, total: number) => {
        const phi = Math.acos(-1 + (2 * i) / total);
        const theta = Math.sqrt(total * Math.PI) * phi;
        return {
            x: RADIUS * Math.cos(theta) * Math.sin(phi),
            y: RADIUS * Math.sin(theta) * Math.sin(phi),
            z: RADIUS * Math.cos(phi)
        };
    };

    // Pre-calculate positions to avoid re-calc on every render
    const unitsWithPos = units.map((unit, i) => ({
        ...unit,
        ...getPosition(unit, i, units.length)
    }));

    // Helper to project 3D point to 2D screen space based on current rotation
    const project = (p: { x: number, y: number, z: number }, rot: { x: number, y: number }) => {
        const cosX = Math.cos(rot.x);
        const sinX = Math.sin(rot.x);
        const cosY = Math.cos(rot.y);
        const sinY = Math.sin(rot.y);

        // Rotate Y
        let x = p.x * cosY - p.z * sinY;
        let z = p.z * cosY + p.x * sinY;
        // Rotate X
        let y = p.y * cosX - z * sinX;
        z = z * cosX + p.y * sinX;

        const scale = (z + RADIUS * 2) / (RADIUS * 3);
        const opacity = Math.max(0.1, (z + RADIUS) / (RADIUS * 2));
        const zIndex = Math.floor(((z + RADIUS) / (RADIUS * 2)) * 90) + 10;

        return { x, y, z, scale, opacity, zIndex };
    };

    // Generate Arc Path between two 3D points
    const getArcPath = (u1: { x: number, y: number, z: number }, u2: { x: number, y: number, z: number }) => {
        const points = [];
        const segments = 20;

        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const x = u1.x + (u2.x - u1.x) * t;
            const y = u1.y + (u2.y - u1.y) * t;
            const z = u1.z + (u2.z - u1.z) * t;

            // Project back to sphere surface length
            const len = Math.sqrt(x * x + y * y + z * z);
            const scale = RADIUS / len; // Normalize to radius

            points.push({ x: x * scale, y: y * scale, z: z * scale });
        }

        const projected = points.map(p => project(p, rotation));

        return projected.reduce((acc, p, i) => {
            return acc + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`);
        }, "");
    };

    // Handle Rotation Logic
    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        if ('touches' in e && e.touches.length > 1) return;
        setIsDragging(true);
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
        setStartPos({ x: clientX, y: clientY });
    };

    const handleMouseMove = useCallback((e: MouseEvent | TouchEvent) => {
        if (!isDragging) return;

        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - startPos.x;
        const deltaY = clientY - startPos.y;

        setRotation(prev => ({
            x: prev.x + deltaY * 0.005,
            y: prev.y + deltaX * 0.005
        }));

        setStartPos({ x: clientX, y: clientY });
    }, [isDragging, startPos]);

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            window.addEventListener('touchmove', handleMouseMove, { passive: false });
            window.addEventListener('touchend', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('touchmove', handleMouseMove);
            window.removeEventListener('touchend', handleMouseUp);
        };
    }, [isDragging, handleMouseMove]);

    // Auto-rotation when idle
    useEffect(() => {
        if (!isDragging) {
            const animate = () => {
                setRotation(prev => ({
                    x: prev.x * 0.98,
                    y: prev.y + 0.002
                }));
                requestRef.current = requestAnimationFrame(animate);
            };
            requestRef.current = requestAnimationFrame(animate);
        } else if (requestRef.current) {
            cancelAnimationFrame(requestRef.current);
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isDragging]);

    return (
        <div
            ref={containerRef}
            className="w-full h-[600px] md:h-[800px] relative overflow-hidden bg-stone-50 border border-stone-200 rounded-3xl shadow-inner cursor-move touch-none flex items-center justify-center perspective-1000 z-0"
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
        >
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-radial-gradient from-brand-purple/5 via-transparent to-transparent pointer-events-none z-0" />

            {/* Particle Field */}
            <div className="absolute inset-0 animate-spin-slow pointer-events-none z-0 opacity-60">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-brand-purple"
                        style={{
                            width: Math.random() * 4 + 'px',
                            height: Math.random() * 4 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                            opacity: Math.random() * 0.3
                        }}
                    />
                ))}
            </div>

            {/* 3D Wireframe Globe */}
            <div
                className="absolute w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none preserve-3d"
                style={{ transform: `rotateX(${rotation.x}rad) rotateY(${rotation.y}rad)` }}
            >
                {/* Longitude Lines */}
                {[...Array(12)].map((_, i) => (
                    <div key={`long-${i}`} className="absolute inset-0 rounded-full border border-stone-400/40" style={{ transform: `rotateY(${i * 15}deg)` }} />
                ))}
                {/* Latitude Lines */}
                {[...Array(11)].map((_, i) => (
                    <div key={`lat-${i}`}
                        className="absolute inset-x-0 mx-auto rounded-full border border-stone-400/40"
                        style={{
                            top: `${(i + 1) * 8.33}%`,
                            bottom: `${(i + 1) * 8.33}%`,
                            width: `${Math.cos(((i + 1) * 8.33 / 50 - 1) * Math.PI / 2) * 100}%`
                        }}
                    />
                ))}

                {/* Core Glow */}
                <div className="absolute inset-0 rounded-full bg-brand-purple/5 blur-3xl scale-90" />
            </div>

            {/* SVG Layer for Connecting Lines */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <svg className="w-full h-full overflow-visible" style={{ transform: 'translate(50%, 50%)' }}>
                    {unitsWithPos.map((unit, i) => {
                        if (i === unitsWithPos.length - 1) return null;
                        const nextUnit = unitsWithPos[i + 1];
                        const path = getArcPath(unit, nextUnit);

                        const p1 = project(unit, rotation);
                        const p2 = project(nextUnit, rotation);
                        const avgZ = (p1.z + p2.z) / 2;
                        const opacity = Math.max(0.1, (avgZ + RADIUS) / (RADIUS * 2));

                        return (
                            <path
                                key={`path-${i}`}
                                d={path}
                                stroke="url(#gradient-line)"
                                strokeWidth="3"
                                fill="none"
                                strokeOpacity={opacity}
                                strokeLinecap="round"
                            />
                        );
                    })}
                    <defs>
                        <linearGradient id="gradient-line" x1="0%" y1="0%" y2="0%">
                            <stop offset="0%" stopColor="#e11d48" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* Unit Nodes */}
            <div className="relative w-full h-full preserve-3d flex items-center justify-center">
                {unitsWithPos.map((unit) => {
                    const p = project(unit, rotation);

                    // Status Logic
                    const isCompleted = unit.unit_id < maxUnlockedUnit;
                    const isCurrent = unit.unit_id === maxUnlockedUnit;
                    const isLocked = unit.unit_id > maxUnlockedUnit;

                    if (p.scale < 0.1) return null;

                    return (
                        <div
                            key={unit.unit_id}
                            className="absolute flex items-center justify-center group will-change-transform"
                            style={{
                                transform: `translate3d(${p.x}px, ${p.y}px, 0px) scale(${p.scale})`,
                                zIndex: p.zIndex,
                                opacity: p.opacity
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!isLocked) onUnitClick(unit);
                            }}
                        >
                            <div className={cn(
                                "flex flex-col items-center gap-2 transition-all duration-300",
                                isCurrent ? "scale-110" : "hover:scale-110"
                            )}>
                                {/* Image Bubble */}
                                <div className={cn(
                                    "w-20 h-20 rounded-full border-4 shadow-xl overflow-hidden relative transition-all bg-white",
                                    isCompleted ? "border-brand-pink shadow-brand-pink/20" :
                                        isCurrent ? "border-brand-purple shadow-brand-purple/40 animate-pulse-slow" :
                                            "border-stone-300 grayscale brightness-75"
                                )}>
                                    <img
                                        src={UNIT_IMAGES[unit.unit_id] || `https://ui-avatars.com/api/?name=${unit.title}&background=random`}
                                        alt={unit.title}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Overlay Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                                        {isCompleted && <CheckCircle className="w-8 h-8 text-brand-pink drop-shadow-md bg-white/50 rounded-full" />}
                                        {isCurrent && <Play className="w-8 h-8 text-brand-purple drop-shadow-md fill-brand-purple bg-white/50 rounded-full" />}
                                        {isLocked && <Lock className="w-6 h-6 text-stone-400 drop-shadow-md" />}
                                    </div>
                                </div>

                                {/* Label Bubble */}
                                <div className={cn(
                                    "bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-stone-200 text-center min-w-[100px] shadow-sm",
                                    isCurrent ? "scale-100" : "opacity-0 group-hover:opacity-100 scale-90"
                                )}>
                                    <p className="text-brand-dark font-bold text-xs whitespace-nowrap">{unit.title}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Instruction Overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-brand-dark/40 text-xs font-mono pointer-events-none bg-white/50 px-4 py-1 rounded-full backdrop-blur-sm">
                DRAG TO ROTATE WORLD
            </div>
        </div>
    );
}
