
import React from 'react';

const Principles = ({ t }: any) => {
    const cards = [
        { title: t.principles.p1_title, desc: t.principles.p1_desc, icon: '⚡', delay: '0s' },
        { title: t.principles.p2_title, desc: t.principles.p2_desc, icon: '🎨', delay: '0.1s' },
        { title: t.principles.p3_title, desc: t.principles.p3_desc, icon: '🛡️', delay: '0.2s' }
    ];

    return (
        <section className="py-32 px-6">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-3 gap-10">
                    {cards.map((card, idx) => (
                        <div 
                            key={idx} 
                            className="hologram-card p-12 text-center reveal-up group animate-float" 
                            style={{ animationDelay: card.delay, transformStyle: 'preserve-3d' }}
                        >
                            <div className="text-5xl mb-8 group-hover:scale-125 transition-transform inline-block" style={{ transform: 'translateZ(40px)' }}>
                                {card.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-6 text-[#00F0FF] tracking-widest uppercase" style={{ transform: 'translateZ(30px)' }}>
                                {card.title}
                            </h3>
                            <p className="text-gray-400 font-mono text-sm leading-relaxed" style={{ transform: 'translateZ(20px)' }}>
                                {card.desc}
                            </p>
                            <div className="mt-8 h-1 w-0 bg-[#00F0FF] mx-auto group-hover:w-full transition-all duration-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Principles;
