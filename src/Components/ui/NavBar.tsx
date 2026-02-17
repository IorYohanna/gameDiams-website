const Navbar = () => {
  const links: string[] = ['Accueil', 'Service', 'Top Up', 'Contact'];

  return (
    <nav className="fixed w-full z-40 px-6 py-4 mix-blend-screen text-white bg-linear-to-b from-[#020617] to-transparent">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="font-cyber font-bold text-2xl tracking-widest text-[#00e1ff]">
          RAMAKA<span className="text-[#1d4ed8]"> STORE</span>
        </div>
        
        <div className="hidden md:flex gap-8 font-bold font-['Orbitron'] uppercase tracking-widest text-sm">
          {links.map((item, i) => (
            <a key={i} href="#" className="hover:text-[#00e1ff] transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1d4ed8] group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>
        
        <button className="bg-[#1d4ed8] text-white uppercase px-6 py-2 clip-glitch hover:bg-[#00e1ff] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(29,78,216,0.5)]">
          Se Connecter
        </button>
      </div>
    </nav>
  );
};

export default Navbar;