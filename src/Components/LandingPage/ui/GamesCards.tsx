/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GameCards = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.game-card');
      cards.forEach((card: any, i: number) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: "top 85%" },
          y: 100, opacity: 0, duration: 0.8, delay: i * 0.2
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 relative max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h3 className="font-heavy text-4xl text-white mb-2">
          SELECTIONNER VOS <span className="text-[#1d4ed8] drop-shadow-[0_0_10px_#1d4ed8]">JEUX</span>
        </h3>
        <div className="h-1 w-24 bg-[#00e1ff] mx-auto shadow-[0_0_10px_#00e1ff]"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="game-card group relative h-[500px] bg-[#050b1e] border border-blue-900/30 overflow-hidden clip-glitch cursor-pointer">
          <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070" alt="PUBG" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-700 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent"></div>
          
          <div className="absolute top-4 left-4 bg-[#00e1ff] text-black font-bold px-3 py-1 transform -skew-x-12">
            MEILLEUR VENTE
          </div>
          
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <h2 className="text-6xl font-heavy text-transparent text-stroke-secondary group-hover:text-[#00e1ff] transition-colors duration-300">PUBG</h2>
            <h3 className="text-2xl font-cyber text-white">MOBILE</h3>
            <div className="mt-4 flex justify-between items-end border-t border-blue-800/30 pt-4">
              <p className="text-gray-400 text-sm max-w-[60%]">UC Packs, Royal Pass & Exclusive Skins.</p>
              <span className="text-[#00e1ff] font-bold text-xl group-hover:translate-x-2 transition-transform">GO -&gt;</span>
            </div>
          </div>
        </div>

        <div className="game-card group relative h-[500px] bg-[#050b1e] border border-blue-900/30 overflow-hidden clip-glitch mt-0 md:mt-16 cursor-pointer">
          <img src="https://images.unsplash.com/photo-1627856014759-2a57597fba17?q=80&w=1974" alt="Free Fire" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-700 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent"></div>
          
          <div className="absolute top-4 right-4 bg-[#1d4ed8] text-white font-bold px-3 py-1 transform skew-x-12 shadow-[0_0_15px_#1d4ed8]">
            HOT DEAL
          </div>

          <div className="absolute bottom-0 left-0 p-8 w-full">
            <h2 className="text-6xl font-heavy text-transparent text-stroke-primary group-hover:text-[#1d4ed8] transition-colors duration-300">FREE</h2>
            <h3 className="text-2xl font-cyber text-white">FIRE</h3>
            <div className="mt-4 flex justify-between items-end border-t border-blue-800/30 pt-4">
              <p className="text-gray-400 text-sm max-w-[60%]">Diamonds, Elite Pass & Bundles.</p>
              <span className="text-[#1d4ed8] font-bold text-xl group-hover:translate-x-2 transition-transform">GO -&gt;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameCards;
