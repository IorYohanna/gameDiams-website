const Footer = () => (
  <footer className="border-t border-white/10 bg-black py-12 relative overflow-hidden">
    <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#ff0099] blur-[100px] opacity-20 pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div>
        <h2 className="font-heavy text-3xl text-white">RAMAKA STORE</h2>
        <p className="text-gray-600 text-sm max-w-xs mt-2">
          La référence gaming pour vos achats de devises. 
          Vos achats  n'ont jamais été aussi sûr et rapide.
        </p>
      </div>
      <div className="flex gap-6">
        {['Facebook', 'Email', 'Instagram'].map(social => (
          <a key={social} href="#" className="text-gray-500 hover:text-[#00f3ff] font-bold uppercase text-sm transition-colors">
            {social}
          </a>
        ))}
      </div>
      <div className="text-gray-600 text-xs font-mono">
        © 2026 RAMAKA STORE
      </div>
    </div>
  </footer>
);

export default Footer;