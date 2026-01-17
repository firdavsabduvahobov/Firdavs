
import React from 'react';

const About = ({ t }: any) => {
    return (
        <section id="about" className="py-32 px-6">
            <div className="container mx-auto max-w-5xl">
                <div className="hologram-card p-1 md:p-1 reveal-up shadow-2xl">
                    <div className="bg-black/40 rounded-[20px] p-8 md:p-20 relative overflow-hidden">
                        {/* OS Window header */}
                        <div className="absolute top-0 left-0 w-full h-12 bg-white/5 flex items-center px-6 gap-2 border-b border-white/5">
                            <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                            <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                            <span className="ml-4 font-mono text-[8px] opacity-30 uppercase tracking-widest">USER_PROFILE_METADATA.LOG</span>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-16 mt-10">
                            <div className="flex-1" style={{ transform: 'translateZ(50px)' }}>
                                <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tighter">
                                    THE_ARCHITECT<span className="text-[#8B5CFF]">.</span>
                                </h2>
                                <p className="text-lg md:text-2xl leading-relaxed text-gray-400 font-light mb-12">
                                    {t.about.content}
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    {['Optimization', 'Scalability', 'Precision', 'Creativity'].map(word => (
                                        <div key={word} className="flex items-center gap-3 font-mono text-[10px] text-[#00F0FF]">
                                            <div className="w-4 h-[1px] bg-[#00F0FF]"></div>
                                            {word.toUpperCase()}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:w-72 flex flex-wrap lg:flex-col gap-4">
                                {t.about.skills.map((skill: string) => (
                                    <div 
                                        key={skill} 
                                        className="squircle-btn flex-1 lg:flex-none py-4 px-6 text-center font-mono text-[10px] tracking-widest uppercase hover:bg-[#8B5CFF]/10"
                                        style={{ transform: 'translateZ(30px)' }}
                                    >
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
