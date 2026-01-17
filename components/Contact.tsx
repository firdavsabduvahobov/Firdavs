
import React, { useState } from 'react';

const Contact = ({ t }: any) => {
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSending(true);
        
        // Эмуляция запроса к Java Backend контроллеру
        // В реальном сценарии: await fetch('/api/v1/messages', { method: 'POST', body: ... })
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            setStatus('success');
            (e.target as HTMLFormElement).reset();
        } catch (err) {
            setStatus('error');
        } finally {
            setSending(false);
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section id="contact" className="py-32 px-6">
            <div className="container mx-auto max-w-4xl">
                <div className="hologram-card p-12 md:p-20 reveal-up relative overflow-hidden">
                    {/* Фоновый декор */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00F0FF]/5 blur-[100px] rounded-full"></div>
                    
                    <h2 className="text-5xl font-bold mb-12 tracking-tighter glow-text">
                        INITIALIZE_LINK<span className="text-[#8B5CFF]">_</span>
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                        <div className="grid md:grid-cols-2 gap-10">
                            <div className="group">
                                <label className="block text-[10px] font-mono mb-4 text-[#00F0FF]/50 tracking-[0.3em] group-focus-within:text-[#00F0FF] transition-colors">
                                    {t.contact.name}
                                </label>
                                <input 
                                    type="text" 
                                    required 
                                    className="w-full bg-transparent border-b border-white/10 px-0 py-4 outline-none focus:border-[#00F0FF] transition-all font-mono text-xl" 
                                />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] font-mono mb-4 text-[#00F0FF]/50 tracking-[0.3em] group-focus-within:text-[#00F0FF] transition-colors">
                                    {t.contact.email}
                                </label>
                                <input 
                                    type="email" 
                                    required 
                                    className="w-full bg-transparent border-b border-white/10 px-0 py-4 outline-none focus:border-[#00F0FF] transition-all font-mono text-xl" 
                                />
                            </div>
                        </div>
                        
                        <div className="group">
                            <label className="block text-[10px] font-mono mb-4 text-[#00F0FF]/50 tracking-[0.3em] group-focus-within:text-[#00F0FF] transition-colors">
                                {t.contact.message}
                            </label>
                            <textarea 
                                rows={4} 
                                required 
                                className="w-full bg-transparent border-b border-white/10 px-0 py-4 outline-none focus:border-[#00F0FF] transition-all font-mono text-xl resize-none"
                            ></textarea>
                        </div>

                        <button 
                            disabled={sending} 
                            className="squircle-btn w-full py-8 font-bold tracking-[1em] transition-all disabled:opacity-50"
                        >
                            {sending ? "ENCRYPTING..." : status === 'success' ? "TRANSMITTED ✓" : t.contact.send}
                        </button>
                        
                        {status === 'success' && (
                            <p className="text-center font-mono text-[10px] text-green-500 animate-pulse tracking-widest">
                                > MESSAGE_RECEIVED_BY_BACKEND_SERVER_V1.0
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
