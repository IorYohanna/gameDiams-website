import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export const Partners = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".marquee-content", {
        xPercent: -50, repeat: -1, duration: 20, ease: "linear"
      });
    }, marqueeRef);
    return () => ctx.revert();
  }, []);

  const partners = [
    { name: "VISA", color: "text-white" },
    { name: "ORANGE", color: "text-white" },
    { name: "MVOLA", color: "text-[#00E5FF]" },
    { name: "RAMAKA", color: "text-gray-500" },
    { name: "AIRTEL", color: "text-red-500" },
  ];

  return (
    <section ref={marqueeRef} className="py-8 font-cyber border-y border-white/5 bg-transparent overflow-hidden">
      <div className="flex w-[200%] marquee-content">
        {[...partners, ...partners, ...partners].map((p, i) => (
          <div key={i} className="flex-1 flex items-center justify-center min-w-50 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
            <span className={`text-xl font-cyber font-bold tracking-widest ${p.color}`}>{p.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};