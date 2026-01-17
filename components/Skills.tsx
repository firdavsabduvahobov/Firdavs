
import React from 'react';

const SkillCard = ({ label, items, color }: any) => (
    <div className="hologram-card p-10 reveal-up group hover:border-[#00F0FF]/50 transition-all duration-500" style={{ transformStyle: 'preserve-3d' }}>
        <div className="flex items-center gap-4 mb-10" style={{ transform: 'translateZ(30px)' }}>
            <div className={`w-3 h-3 rounded-full bg-[${color}] shadow-[0_0_15px_${color}]`}></div>
            <h3 className="text-xl font-bold tracking-widest uppercase">{label}</h3>
        </div>
        <div className="space-y-6" style={{ transform: 'translateZ(20px)' }}>
            {items.map((item: string) => (
                <div key={item} className="flex justify-between items-center group/item">
                    <span className="font-mono text-sm text-gray-500 group-hover/item:text-white transition-colors">{item}</span>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className={`w-4 h-1 rounded-full ${i <= 4 ? 'bg-[#00F0FF]' : 'bg-white/10'} shadow-sm`}></div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const Skills = ({ t }: any) => {
    return (
        <section id="skills" className="py-32 px-6 relative">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 reveal-up">
                    <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase">
                        Core_Engine<span className="text-[#00F0FF]">.</span>
                    </h2>
                    <div className="text-right font-mono text-[10px] tracking-widest text-[#00F0FF]/50">
                        SYSTEM_EFFICIENCY: 98.4%<br/>
                        LATENCY: 12ms
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    <SkillCard 
                        label={t.skills.frontend} 
                        color="#00F0FF"
                        items={["React / TypeScript", "Next.js / SSR", "Tailwind CSS", "Three.js / Canvas"]}
                    />
                    <SkillCard 
                        label={t.skills.backend} 
                        color="#8B5CFF"
                        items={["Node.js / Express", "PostgreSQL / Prisma", "Redis / WebSockets", "Python / Fast-API"]}
                    />
                </div>
            </div>
        </section>
    );
};

export default Skills;
