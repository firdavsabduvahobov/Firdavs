
import React from 'react';

const Footer = ({ t }: any) => {
    return (
        <footer className="py-12 px-6 border-t border-white/5 font-mono">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center opacity-40 text-[10px] gap-6">
                <div>© {new Date().getFullYear()} FIRDAVS_ABDUVAKHOBOV // ALL_RIGHTS_RESERVED</div>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-[#00F0FF]">PRIVACY_PROTOCOL</a>
                    <a href="#" className="hover:text-[#00F0FF]">CORE_OS_v2.6</a>
                    <a href="#" className="hover:text-[#00F0FF]">TERMINAL</a>
                </div>
                <div className="text-right">BASED_IN: FERGANA, UZBEKISTAN</div>
            </div>
        </footer>
    );
};

export default Footer;
