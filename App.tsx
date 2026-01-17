
import React, { useState, useEffect } from 'react';
import { translations } from './services/i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Principles from './components/Principles';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [lang, setLang] = useState<'EN' | 'UZ' | 'RU'>(() => {
        return (localStorage.getItem('app_lang') as any) || 'RU';
    });

    const toggleLang = () => {
        const order: ('EN' | 'UZ' | 'RU')[] = ['UZ', 'EN', 'RU'];
        const next = order[(order.indexOf(lang) + 1) % order.length];
        setLang(next);
        localStorage.setItem('app_lang', next);
    };

    const t = translations[lang];

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, [lang]);

    return (
        <div className="min-h-screen">
            <Navbar lang={lang} toggleLang={toggleLang} t={t} />
            <main>
                <Hero t={t} />
                <About t={t} />
                <Skills t={t} />
                <Principles t={t} />
                <Projects t={t} />
                <Contact t={t} />
            </main>
            <Footer t={t} />
        </div>
    );
};

export default App;
