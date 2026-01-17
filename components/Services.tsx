
import React from 'react';

const Services = ({ t }: any) => {
    const services = [
        { title: t.services.s1, icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4", delay: "0s" },
        { title: t.services.s2, icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", delay: "1s" },
        { title: t.services.s3, icon: "M13 10V3L4 14h7v7l9-11h-7z", delay: "2s" }
    ];

    return (
        <section className="py-24 px-6 bg-black/40">
            <div className="container mx-auto">
                <h2 className="text-center text-3xl md:text-5xl font-bold mb-20 tracking-widest uppercase reveal-up">
                    <span className="neon-text">[</span> {t.services.title} <span className="neon-text">]</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <div 
                            key={i} 
                            className="hologram-card p-10 md:p-12 flex flex-col items-center text-center reveal-up animate-float"
                            style={{ animationDelay: s.delay }}
                        >
                            <div className="w-20 h-20 rounded-full bg-[#00F0FF]/5 flex items-center justify-center mb-8 border border-[#00F0FF]/20 group-hover:border-[#00F0FF] transition-all duration-500">
                                <svg className="w-10 h-10 text-[#00F0FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                                </svg>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold mb-4 tracking-tight uppercase">{s.title}</h3>
                            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent my-6"></div>
                            <p className="text-xs font-mono text-gray-500 mb-8 uppercase leading-relaxed">
                                Operational Status: Active<br/>Encryption: RSA_4096
                            </p>
                            <button className="text-[10px] font-mono tracking-[0.3em] text-[#00F0FF] uppercase hover:text-white transition-colors">
                                // INITIALIZE_REQUEST
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
