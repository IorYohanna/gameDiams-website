import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".hero-title-char", {
        y: 100,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "back.out(1.7)",
      })
        .from(".hero-sub", { x: -50, opacity: 0, duration: 0.5 }, "-=0.5")
        .from(
          ".hero-btn",
          { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 },
          "-=0.3",
        );
    }, containerRef);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;

      gsap.to(".parallax", {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const title = "RAMAKA";

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80 grayscale mix-blend-luminosity"
        >
          <source src="/src/assets/bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#020617]/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-linear-to-t from-[#020617] via-[#020617]/40 to-[#020617]"></div>
      </div>
      <div className="parallax absolute top-20 right-10 text-6xl font-heavy text-[#1d4ed8] opacity-10 rotate-12 select-none pointer-events-none">
        Surete
      </div>
      <div className="parallax absolute bottom-20 left-10 text-6xl font-heavy text-[#00e1ff] opacity-10 -rotate-6 select-none pointer-events-none">
        En Ligne
      </div>
      <div className="relative z-10 text-center flex flex-col items-center">
        <h2 className="hero-sub capitalize font-cyber text-[#00e1ff] tracking-[0.5em] text-sm md:text-xl mb-4 drop-shadow-[0_0_10px_rgba(0,225,255,0.5)]">
          La plateforme la plus rapide et sécurisée <br/> pour dominer sur vos jeux favoris
        </h2>

        <h1 className="text-7xl md:text-[9rem] leading-none font-heavy uppercase">
          <div className="flex justify-center overflow-hidden">
            {title.split("").map((c, i) => (
              <span
                key={i}
                className="hero-title-char inline-block text-white drop-shadow-[0_0_25px_rgba(29,78,216,0.8)]"
              >
                {c}
              </span>
            ))}
          </div>
          <div className="flex justify-center overflow-hidden -mt-2 md:-mt-8">
            <span className="hero-title-char text-stroke-primary md:text-[7rem] text-5xl opacity-80">
              STORE
            </span>
          </div>
        </h1>

        <div className="hero-btn mt-12 flex gap-6">
          <button className=" px-8 py-3 bg-[#00e1ff] text-black font-bold uppercase tracking-wider clip-glitch hover:translate-x-1 hover:-translate-y-1 transition-transform shadow-[4px_4px_0px_#1d4ed8]">
            Recharger
          </button>
          <button className="px-8 py-3 border border-white/20 text-blue-100 font-bold uppercase tracking-wider clip-glitch hover:bg-[#1d4ed8]/20 hover:border-[#1d4ed8] transition-all">
            <span></span>Voir les offres
          </button>
        </div>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
    </section>
  );
};

export default Hero;
