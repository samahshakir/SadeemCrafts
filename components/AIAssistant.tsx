
import React, { useState, useEffect, useRef } from 'react';
import { GeminiLiveManager } from '../services/geminiService';
import { Language, Translations } from '../types';

interface AIAssistantProps {
  lang: Language;
  t: Translations['ai'];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ lang, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'active' | 'error' | 'closed'>('idle');
  const [transcriptions, setTranscriptions] = useState<{ text: string, isModel: boolean }[]>([]);
  const managerRef = useRef<GeminiLiveManager | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const toggleSession = async () => {
    if (status === 'active' || status === 'connecting') {
      managerRef.current?.stop();
      setStatus('idle');
      return;
    }

    if (!managerRef.current) {
      managerRef.current = new GeminiLiveManager();
    }

    if (!outputAudioContextRef.current) {
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    nextStartTimeRef.current = 0;

    managerRef.current.start(t.instruction, {
      onAudioData: (buffer) => {
        if (!outputAudioContextRef.current) return;
        const source = outputAudioContextRef.current.createBufferSource();
        source.buffer = buffer;
        source.connect(outputAudioContextRef.current.destination);
        
        nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
        source.start(nextStartTimeRef.current);
        nextStartTimeRef.current += buffer.duration;
        
        sourcesRef.current.add(source);
        source.onended = () => sourcesRef.current.delete(source);
      },
      onInterrupted: () => {
        sourcesRef.current.forEach(s => {
          try {
            s.stop();
          } catch (e) {
            // ignore if already stopped
          }
        });
        sourcesRef.current.clear();
        nextStartTimeRef.current = 0;
      },
      onStatusChange: (s) => setStatus(s),
      onTranscription: (text, isModel) => {
        setTranscriptions(prev => [...prev.slice(-4), { text, isModel }]);
      }
    });
  };

  return (
    <div className={`fixed bottom-8 ${lang === 'ar' ? 'left-8' : 'right-8'} z-[100]`}>
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="glass p-4 rounded-full shadow-xl hover:scale-110 transition-transform group flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
             <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
             </svg>
          </div>
          <span className="font-semibold pr-2 hidden md:block">{t.button}</span>
        </button>
      ) : (
        <div className="glass w-80 md:w-96 p-6 rounded-3xl shadow-2xl flex flex-col gap-4 border border-white/50 animate-fade-in">
          <div className="flex items-center justify-between border-b border-white/20 pb-4">
            <h3 className="font-bold text-slate-800">{t.heading}</h3>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-black">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="h-48 overflow-y-auto flex flex-col gap-3 py-2 custom-scrollbar">
             {transcriptions.length === 0 && (
               <p className="text-sm text-slate-400 italic text-center mt-8">
                 {status === 'active' ? t.statusActive : status === 'connecting' ? t.statusConnecting : t.idleText}
               </p>
             )}
             {transcriptions.map((tr, i) => (
               <div key={i} className={`flex ${tr.isModel ? 'justify-start' : 'justify-end'}`}>
                 <div className={`max-w-[80%] text-xs p-3 rounded-2xl ${tr.isModel ? 'bg-white/60 text-slate-800' : 'bg-black text-white'}`}>
                   {tr.text}
                 </div>
               </div>
             ))}
          </div>

          <button 
            onClick={toggleSession}
            className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md ${
              status === 'active' ? 'bg-red-500 text-white animate-pulse' : 'bg-black text-white hover:bg-slate-800'
            }`}
          >
            {status === 'active' ? (
               <>
                 <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                 {lang === 'en' ? 'Stop Recording' : 'إيقاف التسجيل'}
               </>
            ) : (
              lang === 'en' ? 'Start Consultant Session' : 'بدء جلسة استشارية'
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;