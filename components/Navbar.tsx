
import React, { useState, useEffect } from 'react';

const Navbar = ({ lang, toggleLang, t }: any) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 100);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 md:pt-10 transition-all duration-500">
            <nav className={`
                relative flex items-center justify-between gap-10 px-8 py-4 
                rounded-full border transition-all duration-500
                ${scrolled 
                    ? 'w-[95%] md:w-[800px] bg-black/80 border-[#00F0FF]/30 backdrop-blur-2xl shadow-[0_0_30px_rgba(0,0,0,0.5)]' 
                    : 'w-[95%] md:w-[1000px] bg-transparent border-white/5 backdrop-blur-sm'
                }
            `}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00F0FF] to-[#8B5CFF] rotate-12 flex items-center justify-center text-black font-bold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                        F
                    </div>
                    <span className="font-mono text-xs font-bold tracking-tighter hidden sm:block uppercase">Core_OS_v2.1</span>
                </div>
                
                <div className="hidden md:flex gap-10 items-center font-mono text-[10px] tracking-[0.2em]">
                    {Object.entries(t.nav).map(([key, label]) => (
                        <a 
                            key={key} 
                            href={`#${key}`} 
                            className="group relative transition-colors hover:text-[#00F0FF]"
                        >
                            {/* Cast label to string to resolve 'unknown' to 'ReactNode' assignability issue */}
                            {label as string}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#00F0FF] transition-all group-hover:w-full"></span>
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        onClick={toggleLang}
                        className="px-4 py-1 rounded-full border border-white/10 hover:border-[#00F0FF] font-mono text-[10px] transition-all flex items-center gap-2 group"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
                        {lang}
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
