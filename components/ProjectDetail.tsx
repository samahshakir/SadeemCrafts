
import React, { useEffect } from 'react';
import { ProjectItem, Language } from '../types';

interface ProjectDetailProps {
  project: ProjectItem;
  onBack: () => void;
  lang: Language;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, lang }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white pt-24 md:pt-32 pb-16 px-6 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-slate-500 hover:text-white transition-colors mb-10 uppercase font-mono text-[9px] tracking-[0.2em]"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={lang === 'en' ? "M10 19l-7-7m0 0l7-7m-7 7h18" : "M14 5l7 7m0 0l-7 7m7-7H3"} />
          </svg>
          {lang === 'en' ? 'Return to Lab' : 'العودة للمختبر'}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          <div className="flex flex-col gap-6">
            <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em]">{project.category}</p>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter shimmer leading-tight">{project.title}</h1>
            <p className="text-base md:text-lg text-slate-400 font-medium leading-relaxed">{project.description}</p>
            
            <div className="flex flex-wrap gap-2.5 mt-2">
              {project.techStack.map((tech, i) => (
                <span key={i} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] font-bold text-slate-300 uppercase tracking-widest">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="relative group">
             <div className="absolute -inset-2 bg-blue-500/5 rounded-[2rem] blur-2xl"></div>
             <img 
               src={project.image} 
               alt={project.title} 
               className="relative rounded-[2rem] border border-white/10 w-full aspect-square md:aspect-[4/3] object-cover shadow-xl" 
             />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 md:mt-24 border-t border-white/5 pt-16">
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-500 tracking-tight">{lang === 'en' ? 'Mission Parameters' : 'معايير المهمة'}</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">{project.challenge}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-500 tracking-tight">{lang === 'en' ? 'Architectural Solution' : 'الحل المعماري'}</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">{project.solution}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
