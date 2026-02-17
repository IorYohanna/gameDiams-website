
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItem { val: string; lbl: string; }

const IdentitySection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".big-text-scroll", {
        x: "-20%",
        scrollTrigger: {
          trigger: ".identity-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const stats: StatItem[] = [
    { val: "24/7", lbl: "SUPPORT" },
    { val: "10s", lbl: "LIVRAISON" },
    { val: "100%", lbl: "SECURE" },
    { val: "50K+", lbl: "AGENTS" }
  ];

  return (
    <section ref={sectionRef} className="identity-section relative py-32 overflow-hidden bg-[#010409]">
      <div className="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1535378437321-292cc2d47ea6?q=80&w=2000" alt="Identity Background" className="w-full h-full object-cover grayscale contrast-150" />
        <div className="absolute inset-0 bg-[#1d4ed8]/20 mix-blend-color-dodge"></div>
      </div>

      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-10 pointer-events-none">
        <div className="big-text-scroll whitespace-nowrap text-[15rem] font-heavy text-white/5 leading-none blur-sm">
          QUI ES TU? QUI ES TU?
        </div>
      </div>

      <div className="relative z-20 max-w-4xl mx-auto text-center px-6">
        <div className="inline-block border border-[#1d4ed8] px-4 py-1 text-[#1d4ed8] font-mono text-sm mb-6 animate-pulse bg-blue-900/10">
          VOS ACHATS EN TOUTES SERENITE
        </div>
        <h2 className="text-5xl md:text-7xl font-heavy text-white mb-8 drop-shadow-[0_0_20px_rgba(29,78,216,0.6)]">
          REJOIGNEZ <span className="text-[#00e1ff] italic">NOUS</span>
        </h2>
        <p className="text-xl text-blue-200/60 mb-10 max-w-2xl mx-auto font-sans leading-relaxed">
          Rejoins l'élite. Ramaka Store n'est pas juste un magasin, c'est ton arsenal. 
          Livraison instantanée, sécurité maximale, style inégalé.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#020617]/80 border border-blue-500/10 p-4 backdrop-blur-md hover:border-[#1d4ed8]/50 transition-colors">
              <div className="text-2xl font-bold text-[#00e1ff] font-cyber drop-shadow-[0_0_5px_#00e1ff]">{stat.val}</div>
              <div className="text-xs text-gray-500 tracking-widest">{stat.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IdentitySection;     