import React, { useState } from 'react';
import Layout from './components/Layout';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectDetail from './components/ProjectDetail';
/** Fix: Import AIAssistant to enable the voice consultant feature */
import AIAssistant from './components/AIAssistant';
import { Language, ProjectItem } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const t = TRANSLATIONS[lang];

  const handleProjectClick = (project: ProjectItem) => {
    setSelectedProject(project);
    window.scrollTo(0, 0);
  };

  return (
    <Layout lang={lang}>
      <Navbar 
        lang={lang} 
        setLang={setLang} 
        t={t.nav} 
        companyName={t.companyName}
      />
      
      {/* Fix: Render AIAssistant with relevant translation strings */}
      <AIAssistant lang={lang} t={t.ai} />
      
      {selectedProject ? (
        <ProjectDetail 
          project={selectedProject} 
          onBack={() => setSelectedProject(null)} 
          lang={lang}
        />
      ) : (
        <main className="container mx-auto max-w-7xl">
          <Hero t={t.hero} />

          {/* Discovery Pulse - Core Software Specializations */}
          <section id="services" className="py-24 md:py-32 px-6 scroll-mt-32">
            <div className="mb-20 flex flex-col items-center text-center">
              <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter shimmer">{t.services.title}</h2>
              <p className="text-slate-500 max-w-md font-mono text-[9px] uppercase tracking-[0.3em]">Engineering the Unthinkable</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 md:gap-y-16">
              {t.services.items.map((service, idx) => (
                <div key={idx} className="pulse-item flex gap-6 md:gap-8 items-start group bento-hover p-4 md:p-6 rounded-2xl transition-all duration-500">
                  <div className="icon-box liquid-glass w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-xl flex items-center justify-center text-white border border-white/5 transition-all duration-700">
                    {service.icon === 'Cpu' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>}
                    {service.icon === 'Shield' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>}
                    {service.icon === 'Eye' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
                    {service.icon === 'Lock' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                    {service.icon === 'Zap' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                    {service.icon === 'Shopping' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>}
                    {service.icon === 'Refresh' && <svg className="w-7 h-7 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-blue-500 transition-colors tracking-tighter">{service.title}</h3>
                    <p className="text-slate-500 max-w-sm text-xs md:text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sadeem Sequence - Process Section */}
          <section id="process" className="py-24 md:py-32 px-6 border-t border-white/5 bg-gradient-to-b from-transparent to-zinc-950/40 scroll-mt-32">
            <div className="mb-20 text-center">
              <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter">{t.process.title}</h2>
              <p className="text-slate-600 font-mono text-[9px] uppercase tracking-[0.4em]">Optimized Execution Loop</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.process.steps.map((step, idx) => (
                <div key={idx} className="relative p-8 rounded-3xl liquid-glass border border-white/5 group hover:border-white/20 transition-all">
                  <div className="absolute top-6 right-8 text-4xl font-black text-white/5 group-hover:text-blue-500/10 transition-colors">0{idx + 1}</div>
                  <h4 className="text-xl font-bold mb-4 text-white group-hover:text-blue-500 transition-colors">{step.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Armory - Tech Stack */}
          <section className="py-24 px-6 overflow-hidden">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
               {t.tech.map((name, i) => (
                 <span key={i} className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-white hover:text-blue-500 cursor-default">
                   {name}
                 </span>
               ))}
            </div>
          </section>

          {/* Moonshot Portfolio Section */}
          <section id="portfolio" className="py-24 md:py-32 px-6 border-y border-white/5 bg-zinc-950/30 scroll-mt-32">
            <div className="flex justify-between items-end mb-16">
              <div>
                <p className="text-blue-500 font-mono text-[9px] uppercase tracking-[0.3em] mb-3">{lang === 'en' ? 'The Moonshot Lab' : 'مختبر الإنجازات'}</p>
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter">{t.portfolio.title}</h2>
              </div>
              <span className="hidden md:block text-[9px] font-mono text-slate-700 uppercase tracking-widest">Revision // 0.9.4.2</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
              {t.portfolio.items.map((project, idx) => (
                <div key={idx} className="group cursor-pointer" onClick={() => handleProjectClick(project)}>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/5 bg-black mb-6">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-transparent opacity-60"></div>
                  </div>
                  <div className="flex justify-between items-start px-2">
                     <div>
                       <p className="text-[9px] font-mono text-blue-500/80 uppercase mb-2 tracking-widest">{project.category}</p>
                       <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-blue-500 transition-colors tracking-tighter">{project.title}</h3>
                     </div>
                     <div className="w-10 h-10 border border-white/5 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={lang === 'en' ? "M14 5l7 7m0 0l-7 7m7-7H3" : "M10 19l-7-7m0 0l7-7m-7 7h18"} /></svg>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Visionary Reviews */}
          <section className="py-24 md:py-40 px-6">
            <div className="max-w-6xl mx-auto">
               <div className="flex flex-col items-center text-center mb-24">
                 <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">{lang === 'en' ? 'Validated by the Vanguard' : 'مصادق عليها من قبل الطليعة'}</h2>
                 <div className="h-0.5 w-12 bg-blue-500 mt-6"></div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
                 {t.reviews.map((review, idx) => (
                   <div key={idx} className="flex flex-col gap-6 md:gap-8 p-2">
                     <p className="text-slate-400 text-base md:text-lg font-medium italic leading-relaxed">"{review.text}"</p>
                     <div className="flex items-center gap-4">
                       <div className="relative">
                          <img src={review.avatar} alt={review.name} className="w-10 h-10 md:w-12 md:h-12 rounded-full grayscale border border-white/10" />
                          <div className="absolute inset-0 rounded-full border border-blue-500/20 scale-110"></div>
                       </div>
                       <div>
                         <div className="text-white font-bold text-xs md:text-sm tracking-tight">{review.name}</div>
                         <div className="text-blue-500 text-[9px] font-mono uppercase tracking-[0.15em] mt-1">{review.role}</div>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </section>

          {/* Obsidian High-Contract CTA */}
          <section id="contact" className="py-32 md:py-48 px-6 scroll-mt-32">
             <div className="bg-white rounded-[3rem] md:rounded-[5rem] p-12 md:p-32 flex flex-col items-center text-center shadow-2xl">
                <h2 className="text-black text-4xl md:text-7xl font-black mb-10 tracking-tighter leading-[0.9] shimmer" style={{ WebkitTextFillColor: 'initial', background: 'none' }}>
                  {lang === 'en' ? 'Initialize\nConsultancy.' : 'بدء\nالاستشارة.'}
                </h2>
                <p className="text-zinc-500 mb-12 md:mb-16 max-w-lg text-sm md:text-lg font-medium">
                  {lang === 'en' ? "From strategic architecture to neural deployment. We build for the Kingdom's next century." : "من الهندسة الاستراتيجية إلى النشر العصبي. نبني لمستقبل المملكة القادم."}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10">
                  <button className="bg-black text-white px-10 md:px-14 py-4 md:py-5 rounded-xl font-black text-[11px] md:text-xs tracking-[0.2em] uppercase hover:invert transition-all">
                    {lang === 'en' ? 'Connect Now' : 'تواصل الآن'}
                  </button>
                  <div className="flex items-center gap-3">
                     <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                     <span className="text-black font-black uppercase tracking-[0.15em] text-[9px]">
                        {lang === 'en' ? 'Session Status: Online' : 'حالة الجلسة: متاح'}
                     </span>
                  </div>
                </div>
             </div>
          </section>
        </main>
      )}

      <footer className="py-16 md:py-24 px-6 border-t border-white/5 bg-black">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-12 md:gap-16">
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase">{t.companyName}</div>
            <p className="text-slate-700 max-w-xs text-[9px] font-bold uppercase tracking-[0.3em] leading-loose">
              {t.footer.tagline}<br/>{t.footer.hq}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-16 md:gap-24 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">
             <div className="flex flex-col gap-4 md:gap-5">
               <span className="text-white/20 mb-1 font-mono">/{t.footer.social}</span>
               <a href="#" className="hover:text-white transition-colors">Digital X</a>
               <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
               <a href="#" className="hover:text-white transition-colors">GitHub</a>
             </div>
             <div className="flex flex-col gap-4 md:gap-5">
               <span className="text-white/20 mb-1 font-mono">/{t.footer.legal}</span>
               <a href="#" className="hover:text-white transition-colors">Security</a>
               <a href="#" className="hover:text-white transition-colors">Standards</a>
             </div>
          </div>
        </div>
      </footer>
    </Layout>
  );
};

export default App;