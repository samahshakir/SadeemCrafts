
import React from 'react';
import { Translations } from '../types';

interface HeroProps {
  t: Translations['hero'];
}

const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section className="relative pt-32 md:pt-44 pb-20 md:pb-32 px-6 flex flex-col items-center text-center">
      {/* Background Gradient Core */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.06)_0%,transparent_70%)] pointer-events-none -z-10"></div>
      
      <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-3 py-1 rounded-full text-[9px] font-bold mb-8 tracking-[0.2em] uppercase text-slate-500">
        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.4)]"></span>
        {t.badge}
      </div>
      
      <h1 className="text-4xl md:text-7xl font-black max-w-5xl leading-[1.1] mb-8 shimmer tracking-tight">
        {t.title}
      </h1>

      <p className="text-base md:text-lg text-slate-500 max-w-2xl mb-12 font-medium leading-relaxed">
        {t.subtitle}
      </p>

      <div className="flex flex-col sm:flex-row gap-5 items-center">
        <button className="group relative bg-white text-black px-8 py-3.5 rounded-xl font-black text-[11px] tracking-[0.15em] uppercase hover:scale-105 active:scale-95 transition-all">
          <span className="relative z-10">{t.ctaPrimary}</span>
          <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
        <button className="text-slate-400 border-b border-white/10 pb-1 text-[11px] font-bold tracking-[0.15em] uppercase hover:text-white transition-colors">
          {t.ctaSecondary}
        </button>
      </div>

      <div className="mt-20 w-full max-w-5xl relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-xl">
          <img 
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1600" 
            alt="Software Engineering Visualization" 
            className="w-full h-[300px] md:h-[450px] object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
