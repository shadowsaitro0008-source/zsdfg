
import React, { useEffect, useRef, useState } from 'react';
import { PhilosophicalSection, ReflectionResponse } from '../types';
import { getPhilosophicalReflection } from '../services/geminiService';

interface ContentBlockProps {
  section: PhilosophicalSection;
  index: number;
}

const ContentBlock: React.FC<ContentBlockProps> = ({ section, index }) => {
  const blockRef = useRef<HTMLDivElement>(null);
  const [reflection, setReflection] = useState<ReflectionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(blockRef.current,
      { opacity: 0, x: index % 2 === 0 ? -100 : 100 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: blockRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, [index]);

  const handleReflect = async () => {
    if (reflection || isLoading) return;
    setIsLoading(true);
    const data = await getPhilosophicalReflection(section.content);
    setReflection(data);
    setIsLoading(false);
  };

  return (
    <div 
      ref={blockRef}
      className={`max-w-4xl mx-auto my-32 relative group`}
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-gray-800 to-transparent opacity-10 group-hover:opacity-25 transition duration-1000"></div>
      <div className="glass p-8 md:p-12 rounded-3xl relative z-10 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/5">
        <div className={`w-12 h-1 bg-gradient-to-r ${section.accent} mb-8 rounded-full`}></div>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 text-white/90 leading-tight">
          {section.title}
        </h2>
        <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed mb-10 italic">
          "{section.content}"
        </p>

        <div className="flex items-center gap-4">
          <button 
            onClick={handleReflect}
            disabled={isLoading}
            className="px-6 py-2 rounded-full border border-white/10 text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
            ) : reflection ? 'Réflexion obtenue' : 'Approfondir la réflexion'}
          </button>
        </div>

        {reflection && (
          <div className="mt-8 pt-8 border-t border-white/5 grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-500 mb-3">Vision IA</h4>
              <p className="text-gray-400 text-base leading-relaxed">{reflection.insight}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-pink-500 mb-3">Perspective Éthique</h4>
              <p className="text-gray-400 text-base leading-relaxed">{reflection.counterPerspective}</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Decorative Index */}
      <span className="absolute -top-10 -left-10 text-[10rem] font-bold text-white/[0.02] select-none pointer-events-none">
        0{index + 1}
      </span>
    </div>
  );
};

export default ContentBlock;
