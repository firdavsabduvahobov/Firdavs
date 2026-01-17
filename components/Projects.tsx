
import React from 'react';

const Projects = ({ t }: any) => {
    const projects = [1, 2, 3];
    return (
        <section id="projects" className="py-32 px-6">
            <div className="container mx-auto">
                <h2 className="text-5xl font-bold mb-20 reveal-up tracking-tighter">PROJECTS<span className="text-[#00F0FF]">.</span></h2>
                <div className="grid md:grid-cols-3 gap-10">
                    {projects.map(id => (
                        <div key={id} className="hologram-card p-4 reveal-up group overflow-hidden">
                            <div className="aspect-video bg-black/80 rounded-2xl mb-6 overflow-hidden relative">
                                <img src={`https://picsum.photos/seed/${id + 10}/800/450`} className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                            </div>
                            <h3 className="text-xl font-bold mb-2 px-4 group-hover:text-[#00F0FF] transition-colors">MODULE_0{id}</h3>
                            <p className="text-gray-500 text-sm px-4 mb-8 font-mono">Neural Interface Deployment v1.0.{id}</p>
                            <div className="flex gap-4 px-4 pb-4">
                                <button className="flex-1 py-3 rounded-xl border border-white/10 text-[10px] font-mono hover:bg-white/5 transition-colors">CODE</button>
                                <button className="flex-1 py-3 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] text-[10px] font-mono">DEMO</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
