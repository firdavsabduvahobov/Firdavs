
import React, { useEffect, useState, useRef } from 'react';

const Hero = ({ t }: any) => {
    const [displayText, setDisplayText] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);
    const subtitle = t.hero.subtitle;

    useEffect(() => {
        let i = 0;
        const chars = "!<>-_\\/[]{}—=+*^?#________";
        const scrambleInterval = setInterval(() => {
            setDisplayText(
                subtitle.split("").map((char: string, index: number) => {
                    if (index < i) return subtitle[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                }).join("")
            );
            if (i >= subtitle.length) clearInterval(scrambleInterval);
            i += 1/3;
        }, 30);
        return () => clearInterval(scrambleInterval);
    }, [subtitle]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const { clientX, clientY } = e;
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        const x = (clientX - left) / width - 0.5;
        const y = (clientY - top) / height - 0.5;
        
        containerRef.current.style.transform = `
            rotateY(${x * 20}deg) 
            rotateX(${-y * 20}deg) 
            translateX(${x * 30}px) 
            translateY(${y * 30}px)
        `;
    };

    const resetTransform = () => {
        if (containerRef.current) {
            containerRef.current.style.transform = 'rotateY(0) rotateX(0) translateX(0) translateY(0)';
        }
    };

    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden">
            <div 
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTransform}
                className="container mx-auto text-center z-10 transition-transform duration-700 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
            >
                <div className="inline-block mb-6 reveal-up" style={{ transform: 'translateZ(50px)' }}>
                    <span className="px-6 py-2 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF] text-[10px] font-mono tracking-[0.5em] animate-pulse">
                        {t.hero.greet}
                    </span>
                </div>
                
                <h1 className="text-6xl md:text-[9rem] font-bold tracking-tighter leading-none mb-10 reveal-up glow-text" style={{ transform: 'translateZ(100px)' }}>
                    {t.hero.title.toUpperCase()}
                </h1>

                <p className="font-mono text-[#00F0FF]/80 text-lg md:text-2xl mb-16 h-8 max-w-4xl mx-auto uppercase tracking-widest reveal-up" style={{ transform: 'translateZ(70px)' }}>
                    <span className="opacity-50 tracking-tighter mr-4">>>></span>
                    {displayText}
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-10 reveal-up" style={{ transform: 'translateZ(150px)' }}>
                    <button className="squircle-btn w-80 h-24 group">
                        <div className="flex items-center gap-4">
                            <span className="w-2 h-2 rounded-full bg-[#00F0FF] group-hover:animate-ping"></span>
                            <span className="font-bold tracking-[0.4em] text-xs text-[#00F0FF]">{t.hero.cta_primary}</span>
                        </div>
                    </button>
                    
                    <button className="squircle-btn w-80 h-24 bg-white/5 border-white/10 group overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        <span className="font-bold tracking-[0.4em] text-xs text-white/70">{t.hero.cta_secondary}</span>
                    </button>
                </div>
            </div>

            {/* Декоративные плавающие элементы */}
            <div className="absolute top-1/4 left-10 w-32 h-32 border border-white/5 rotate-45 animate-pulse hidden lg:block"></div>
            <div className="absolute bottom-1/4 right-10 w-64 h-64 border border-[#00F0FF]/5 -rotate-12 animate-bounce hidden lg:block"></div>
        </section>
    );
};

export default Hero;
