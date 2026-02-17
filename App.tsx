
import React from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Hero from './components/Hero';
import ContentBlock from './components/ContentBlock';
import { PHILOSOPHICAL_CONTENT } from './constants';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-bold tracking-tighter">ODYSSEE.</div>
        <div className="flex gap-8 text-xs font-semibold uppercase tracking-widest">
          <a href="#" className="hover:text-cyan-400 transition-colors">Vision</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Manifeste</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Éthique</a>
        </div>
      </nav>

      {/* Main Sections */}
      <main>
        <Hero />
        
        <div className="px-6 pb-40">
          {PHILOSOPHICAL_CONTENT.map((section, idx) => (
            <ContentBlock 
              key={section.id} 
              section={section} 
              index={idx} 
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5 bg-black/40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="max-w-md">
            <h3 className="text-4xl font-display font-bold mb-4 italic">Conscience & Progrès.</h3>
            <p className="text-gray-500 font-light">
              Un hommage à la capacité humaine de transformer l'imaginaire en réalité par la technologie.
            </p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-600 mb-4">Édition 2024</span>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                <span className="text-sm">X</span>
              </div>
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                <span className="text-sm">I</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-20 text-[10px] uppercase tracking-[0.5em] text-gray-700">
          DESIGNED FOR THE FUTURE — BUILT WITH INTELLIGENCE
        </div>
      </footer>

      {/* Cursor Glow */}
      <div 
        id="cursor-glow" 
        className="fixed top-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none z-0 mix-blend-screen"
        style={{ transform: 'translate(-50%, -50%)' }}
      ></div>

      <script>
        {`
          window.addEventListener('mousemove', (e) => {
            const glow = document.getElementById('cursor-glow');
            if (glow) {
              glow.style.left = e.clientX + 'px';
              glow.style.top = e.clientY + 'px';
            }
          });
        `}
      </script>
    </div>
  );
};

export default App;
