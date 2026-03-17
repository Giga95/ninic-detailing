import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#050508] rounded-t-[4rem] pt-24 pb-12 px-6 md:px-12 lg:px-24 mt-[-4rem] relative z-20 overflow-hidden flex flex-col justify-between">

      {/* Decorative texture or subtle gradient */}
      <div className="absolute inset-0 top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24">

        {/* Brand Area */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <span className="font-sans font-bold text-2xl md:text-3xl tracking-tight uppercase text-foreground">
              Ninić
            </span>
            <span className="font-drama italic text-accent opacity-90 lowercase text-2xl md:text-1xl">
              detailing
            </span>
          </div>
          <p className="font-sans text-slate text-lg max-w-sm">
            Premium nega vođena posvećenošću porodičnog biznisa uz beskompromisan kvalitet.
          </p>

          <div className="mt-4 flex items-center gap-4 border border-white/5 rounded-full px-4 py-2 w-max bg-black/20 backdrop-blur-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_8px_#22c55e]"></div>
            <span className="font-mono text-xs text-foreground/60 uppercase tracking-widest">Primamo rezervacije</span>
          </div>
        </div>

        {/* Nav Links */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-16">

          <div className="flex flex-col gap-5">
            <h4 className="font-mono text-sm text-foreground/40 uppercase tracking-widest">Navigacija</h4>
            <div className="flex flex-col gap-3">
              <a href="#proces" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm hover:-translate-y-[1px] inline-block w-max">Proces</a>
              <a href="#usluge" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm hover:-translate-y-[1px] inline-block w-max">Usluge</a>
              <a href="#preiposle" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm hover:-translate-y-[1px] inline-block w-max">Pre i Posle</a>
              <a href="#galerija" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm hover:-translate-y-[1px] inline-block w-max">Galerija</a>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-mono text-sm text-foreground/40 uppercase tracking-widest">Kontakt</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+38162334881" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm flex items-center gap-2 w-max">
                <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                +381 62 334 881
              </a>
              <a href="https://www.instagram.com/ninic__detailing/" target="_blank" rel="noreferrer" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm flex items-center gap-2 w-max">
                <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                @ninic__detailing
              </a>
              <a href="https://maps.app.goo.gl/eRhTDhMx7996N7TE8" target="_blank" rel="noreferrer" className="font-sans text-foreground/80 hover:text-accent transition-colors text-sm flex items-start gap-2 max-w-[200px]">
                <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                Petra Kočića 1,<br />11282 Petrovčić, Srbija
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-mono text-sm text-foreground/40 uppercase tracking-widest">Radno Vreme</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="grid grid-cols-[110px_1fr] text-foreground/80 items-center">
                <span>Ponedeljak - Petak:</span>
                <span className="font-mono text-accent text-right">09:00 - 17:00</span>
              </div>
              <div className="grid grid-cols-[110px_1fr] text-foreground/80 items-center">
                <span>Subota:</span>
                <span className="font-mono text-accent text-right">09:00 - 15:00</span>
              </div>
              <div className="grid grid-cols-[110px_1fr] text-foreground/50 border-t border-white/5 pt-3 mt-1 items-center">
                <span>Nedelja:</span>
                <span className="text-right">Ne radimo</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto w-full pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-xs text-foreground/40">© {new Date().getFullYear()} Ninić Detailing. Sva prava zadržana.</p>
        <p className="font-mono text-xs text-foreground/30">Developed by <a href="https://www.linkedin.com/in/dragisa-djurasinovic/" target='_blank'>Giga</a></p>
      </div>
    </footer>
  );
}
