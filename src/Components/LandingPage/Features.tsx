import { ShieldCheck, Zap, Headphones } from 'lucide-react';

export const Features = () => {
  const features = [
    { icon: ShieldCheck, title: "100% SÉCURISÉ", desc: "Transactions cryptées SSL. Bannissement de compte impossible avec notre méthode par ID." },
    { icon: Zap, title: "LIVRAISON ÉCLAIR", desc: "Système automatisé. Vos crédits de jeu sont envoyés en moins de 60 secondes." },
    { icon: Headphones, title: "SUPPORT 24/7", desc: "Une équipe de gamers dédiée prête à résoudre vos problèmes à tout moment." },
  ];

  return (
    <section className="py-24 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-linear-to-r from-transparent via-[#00E5FF]/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        {features.map((f, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-4 p-8 clip-card bg-[#050505] hover:bg-[#0a0a0a] transition-colors border border-white/5 hover:border-[#00E5FF]/30">
            <div className="p-4 clip-gaming bg-linear-to-br from-gray-900 to-black border border-white/10 text-[#00E5FF] group-hover:scale-110 transition-transform">
              <f.icon size={32} />
            </div>
            <div>
              <h3 className="text-lg font-tech font-bold text-white mb-2 tracking-wider">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};