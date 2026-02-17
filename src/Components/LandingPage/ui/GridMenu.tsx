
import { Users, MessageSquare, Activity, type LucideIcon } from 'lucide-react';

interface MenuItem {
  title: string;
  icon: LucideIcon;
  color: string;
  borderColor: string;
}

const GridMenu = () => {
  const items: MenuItem[] = [
    { title: "NOUVEAU MEMBRES", icon: Users, color: "text-[#00e1ff]", borderColor: "hover:border-[#00e1ff]" },
    { title: "ACHATS", icon: MessageSquare, color: "text-[#1d4ed8]", borderColor: "hover:border-[#1d4ed8]" },
    { title: "ACTIVTES", icon: Activity, color: "text-[#3b82f6]", borderColor: "hover:border-[#3b82f6]" }
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div key={i} className={`bg-[#020617] border border-blue-900/20 p-8 group transition-all duration-300 ${item.borderColor} hover:bg-blue-900/5 relative overflow-hidden`}>
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
            
            <div className={`${item.color} mb-4 transform group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(0,100,255,0.5)]`}>
              <item.icon size={40} />
            </div>
            <h3 className="text-2xl font-heavy text-white mb-2">{item.title}</h3>
            <p className="text-gray-500 text-sm">
              Accédez à votre espace exclusif. Statuts, bonus et récompenses journalières.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity text-blue-200">
              <span className="w-2 h-2 bg-[#00e1ff] rounded-full shadow-[0_0_5px_#00e1ff]"></span>
              Accéder
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GridMenu;