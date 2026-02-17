
import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    if (!gsap) return;

    const tl = gsap.timeline();
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 100, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 2, ease: "expo.out" }
    ).fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 0.7, y: 0, duration: 1.5, ease: "power2.out" },
      "-=1"
    );

    // Mouse follow effect for the whole hero
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;
      gsap.to(containerRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden">
      <div ref={containerRef} className="text-center z-10 max-w-4xl">
        <span className="inline-block text-cyan-400 font-bold tracking-[0.5em] uppercase text-xs mb-6 opacity-80">
          Manifeste Numérique
        </span>
        <h1 
          ref={titleRef} 
          className="text-6xl md:text-9xl font-display font-bold leading-tight mb-8 text-glow bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
        >
          L'ODYSSEE <br /> <span className="italic">Technologique</span>
        </h1>
        <p ref={subtitleRef} className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
          Une exploration de l’intelligence humaine en mouvement et l’espoir d’un avenir sculpté par l'innovation.
        </p>
      </div>
      
      <div className="absolute bottom-12 animate-bounce opacity-40">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
