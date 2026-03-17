import React from 'react';

const packages = [
  {
    type: "main",
    badge: "ESSENTIAL",
    badgeColor: "text-[#D4AF37]",
    iconColor: "text-[#D4AF37]",
    borderColor: "border-[#D4AF37]/30",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]",
    bg: "bg-[#0A0A0F]",
    title: "Ninić detailing Bronze",
    desc: "Osnovno čišćenje enterijera",
    price: "80€",
    btnStyle: "bg-[#14141A] text-slate hover:bg-white/10 hover:text-white border border-white/5",
    features: [
      "Vađenje sedišta",
      "Dubinsko pranje sedišta",
      "Dubinsko pranje i usisavanje poda",
      "Osnovno čišćenje enterijera",
      "Čišćenje stakala",
      "Dressing plastika"
    ],
    image: "https://images.unsplash.com/photo-1607603750949-d4237d6ee4bc?q=80&w=1000&auto=format&fit=crop"
  },
  {
    type: "main",
    badge: "POPULAR CHOICE",
    badgeColor: "text-[#E6C456]",
    iconColor: "text-[#E6C456]",
    tag: "NAJTRAŽENIJE",
    tagBg: "bg-[#E6C456] text-[#0A0A0F]",
    borderColor: "border-[#E6C456]/60",
    hoverGlow: "hover:shadow-[0_0_50px_rgba(230,196,86,0.3)]",
    bg: "bg-[#0A0A0F]",
    title: "Ninić detailing Silver",
    desc: "Kompletno detaljno čišćenje vozila",
    price: "140€",
    btnStyle: "bg-accent text-[#0A0A0F] hover:shadow-[0_0_20px_rgba(201,168,76,0.6)]",
    features: [
      "Vađenje sedišta",
      "Dubinsko pranje sedišta/kožnih",
      "Dubinsko pranje i usisavanje poda",
      "Detaljno čišćenje svih uvala vrata, kedera, gepeka",
      "Dezinfekcija i čišćenje paročistačem",
      "Čišćenje stakala",
      "Dressing plastika",
      "Spoljno pranje vozila"
    ],
    image: "https://images.unsplash.com/photo-1551522435-0984da632431?q=80&w=1000&auto=format&fit=crop"
  },
  {
    type: "main",
    badge: "PREMIUM",
    badgeColor: "text-[#C9A84C]",
    iconColor: "text-[#C9A84C]",
    tag: "PREMIUM",
    tagBg: "bg-[#C9A84C] text-[#0A0A0F]",
    borderColor: "border-[#C9A84C]/30",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(201,168,76,0.15)]",
    bg: "bg-[#0A0A0F]",
    title: "Ninić detailing Gold",
    desc: "Sa čišćenjem motornog prostora",
    price: "180€",
    btnStyle: "bg-[#14141A] text-slate hover:bg-white/10 hover:text-white border border-white/5",
    features: [
      "Vađenje sedišta",
      "Dubinsko pranje sedišta/kožnih",
      "Dubinsko pranje i usisavanje poda",
      "Detaljno čišćenje svih uvala vrata, kedera, gepeka",
      "Čišćenje motornog prostora",
      "Dezinfekcija i čišćenje paročistačem",
      "Čišćenje stakala",
      "Dressing plastika",
      "Premium spoljno pranje, felni, podkrila"
    ],
    image: "https://images.unsplash.com/photo-1593466144596-8abd50ad2429?q=80&w=1000&auto=format&fit=crop"
  },
  {
    type: "additional",
    badge: "DODATNA USLUGA",
    badgeColor: "text-white",
    tag: "GARANCIJA 1 GODINA",
    tagBg: "bg-white text-black font-bold",
    borderColor: "border-white/20",
    hoverGlow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
    bg: "bg-[#0D0D12]",
    title: "Poliranje farova",
    desc: "Obnova prozirnosti sa keramičkom zaštitom",
    price: "30€",
    features: [
      "Poliranje i obnova prozirnosti farova",
      "Nanošenje keramičke zaštite"
    ]
  },
  {
    type: "additional",
    badge: "DODATNA USLUGA",
    badgeColor: "text-white",
    borderColor: "border-white/20",
    hoverGlow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
    bg: "bg-[#0D0D12]",
    title: "Premium pranje",
    desc: "Enterijer i eksterijer",
    price: "2000 din",
    features: [
      "Premium pranje enterijera",
      "Premium pranje eksterijera"
    ]
  }
];

export default function Usluge({ onSelectPackage }) {
  return (
    <section id="usluge" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#050508] relative w-full overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-20">
          <p className="font-mono text-accent text-sm mb-4 tracking-widest uppercase">Pricing</p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-7xl text-foreground">
            Naše <span className="font-sans text-accent">Usluge</span>
          </h2>
          <p className="text-slate mt-6 text-lg md:text-xl max-w-2xl mx-auto">Prilagođeni paketi dizajnirani da automobilu vrate savršen fabrički sjaj.</p>
        </div>

        <div className="flex flex-col gap-16 w-full">
          {/* Main Packages Row - perfectly symmetrical */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch w-full max-w-6xl mx-auto py-4">
            {packages.filter(p => p.type === 'main').map((pkg, i) => (
              <article 
                key={i} 
                className={`service-card relative flex flex-col rounded-[2.5rem] p-8 md:p-10 transition-all duration-300 border border-t-2 border-transparent ${pkg.bg} group
                  ${i === 1 ? 'md:scale-105 z-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]' : 'md:scale-[0.97] hover:md:scale-100 opacity-90 hover:opacity-100'}
                  hover:-translate-y-2
                `}
              >
                {/* Package Specific Background Image */}
                <div className="absolute inset-0 opacity-[0.03] grayscale transition-all duration-300 group-hover:opacity-[0.07] pointer-events-none rounded-[2.5rem] overflow-hidden">
                  <img src={pkg.image} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Border effect wrapper */}
                <div className={`absolute inset-0 rounded-[2.5rem] border ${pkg.borderColor} transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(201,168,76,0.15)] pointer-events-none`}></div>

                {pkg.tag && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase ${pkg.tagBg} shadow-lg shadow-black/50 z-20 whitespace-nowrap`}>
                    {pkg.tag}
                  </div>
                )}
                
                <div className="mb-6 relative z-10 text-center flex-shrink-0">
                  <h4 className={`text-[10px] md:text-[11px] font-bold uppercase tracking-widest mb-3 ${pkg.badgeColor}`}>{pkg.badge}</h4>
                  <h3 className="text-2xl md:text-[26px] font-bold text-foreground mb-3 font-sans leading-tight">{pkg.title}</h3>
                  <p className="text-sm text-slate px-2">{pkg.desc}</p>
                </div>
                
                <div className="py-6 border-y border-white/5 mb-8 relative z-10 text-center flex-shrink-0">
                  <span className="text-4xl md:text-[44px] font-bold text-foreground font-sans tracking-tighter">{pkg.price}</span>
                </div>

                <ul className="flex-1 space-y-4 mb-10 relative z-10">
                  {pkg.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-1 bg-white/5 border border-white/5 ${pkg.iconColor}`}>
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                      </div>
                      <span className="text-sm text-foreground/80 font-medium leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  onClick={() => onSelectPackage && onSelectPackage(pkg.title)}
                  className={`mt-auto w-full py-4 rounded-xl font-bold text-xs tracking-widest uppercase transition-all relative z-10 ${pkg.btnStyle}`}
                >
                  Odaberi
                </button>
              </article>
            ))}
          </div>

          {/* Additional Packages Divider */}
          <div className="flex items-center gap-6 mt-12 mb-6 max-w-6xl mx-auto w-full opacity-60">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/20"></div>
            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-slate uppercase font-bold">Dodatne Usluge</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/20"></div>
          </div>

          {/* Additional Packages Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl mx-auto py-6">
            {packages.filter(p => p.type === 'additional').map((pkg, i) => (
              <article 
                key={i} 
                className={`service-card relative flex flex-col md:flex-row gap-8 lg:gap-10 items-center rounded-[2.5rem] p-8 lg:p-10 transition-all duration-300 border ${pkg.borderColor} ${pkg.bg} ${pkg.hoverGlow} hover:-translate-y-2`}
              >
                {pkg.tag && (
                  <div className={`absolute -top-3 right-8 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase ${pkg.tagBg} shadow-lg z-20`}>
                    {pkg.tag}
                  </div>
                )}
                
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                  <h4 className={`text-[10px] md:text-[11px] font-bold uppercase tracking-widest mb-3 ${pkg.badgeColor}`}>{pkg.badge}</h4>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-sans tracking-tight">{pkg.title}</h3>
                  <p className="text-sm text-slate mb-6 leading-relaxed max-w-[240px]">{pkg.desc}</p>
                  <span className="text-3xl md:text-4xl font-bold text-accent font-sans">{pkg.price}</span>
                </div>
                
                <div className="flex-1 w-full bg-[#111116] p-6 lg:p-8 rounded-[2rem] border border-white/5 shadow-inner">
                  <ul className="space-y-4">
                    {pkg.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-4">
                        <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12l5 5L20 7"/></svg>
                        <span className="text-sm md:text-base text-foreground/90 font-medium leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
