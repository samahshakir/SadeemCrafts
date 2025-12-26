
import React, { useState, useEffect } from 'react';
import { Language, Translations } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations['nav'];
  companyName: string;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t, companyName }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const riyadhTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Riyadh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
      setTime(riyadhTime);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6">
      <div className="liquid-glass max-w-5xl w-full rounded-2xl px-6 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 md:w-9 md:h-9 bg-white rounded-lg flex items-center justify-center text-black font-black text-lg md:text-xl">
            {lang === 'en' ? 'S' : 'س'}
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-bold tracking-tighter text-white leading-none">{companyName}</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[7px] font-mono uppercase tracking-widest text-slate-500 hidden sm:block">
                Status: Nominal // {time}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 md:gap-10">
          <ul className="hidden lg:flex items-center gap-8 text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
            <li><a href="#services" className="hover:text-white transition-colors cursor-pointer">{t.services}</a></li>
            <li><a href="#portfolio" className="hover:text-white transition-colors cursor-pointer">{t.portfolio}</a></li>
            <li><a href="#process" className="hover:text-white transition-colors cursor-pointer">{t.process}</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors cursor-pointer">{t.contact}</a></li>
          </ul>

          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="text-[10px] font-bold border border-white/10 text-white/80 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all"
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
