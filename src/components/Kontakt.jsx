import React from 'react';

export default function Kontakt() {
  return (
    <section id="kontakt" className="py-24 md:py-32 bg-[#050508] relative w-full overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">

        <div className="mb-16 text-center md:text-left">
          <p className="font-mono text-accent text-sm mb-4 tracking-widest uppercase">Povežimo se</p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-foreground">
            Naš <span className="font-drama italic font-normal text-accent">kontakt</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Contact Details */}
          <div className="flex flex-col gap-10">
            <p className="text-slate text-lg max-w-md">
              Spremni za transformaciju? Posetite našu perionicu ili nas kontaktirajte kako bismo zakazali vaš termin.
            </p>

            <div className="flex flex-col gap-8">
              {/* Lokacija */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-lg text-foreground mb-1">Lokacija</h4>
                  <a href="https://maps.app.goo.gl/eRhTDhMx7996N7TE8" target="_blank" rel="noreferrer" className="text-slate leading-relaxed hover:text-accent transition-colors block">Ninić Detailing<br />Petra Kočića 1<br />11282 Petrovčić, Srbija</a>
                </div>
              </div>

              {/* Telefoni */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-lg text-foreground mb-1">Telefon / Rezervacije</h4>
                  <div className="text-slate leading-relaxed flex flex-col">
                    <a href="tel:+38162334881" className="hover:text-accent transition-colors">+381 62 334 881</a>
                    <a href="tel:+381691433347" className="hover:text-accent transition-colors">+381 69 1433 347</a>
                  </div>
                </div>
              </div>

              {/* Radno Vreme */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-lg text-foreground mb-1">Radno vreme</h4>
                  <p className="text-slate leading-relaxed">
                    Pon - Pet: <span className="text-foreground">09:00 - 17:00</span><br />
                    Subota: <span className="text-foreground">09:00 - 15:00</span><br />
                    Nedelja: <span className="opacity-50">Ne radimo</span>
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Map Placeholder */}
          <div className="w-full h-[400px] lg:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 relative group bg-[#111116]">
            {/* Visual map representation - can be replaced with actual iframe */}
            <iframe
              title="Mapa lokacije auto detailing studija Ninić"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5846.645129218301!2d20.14524216653647!3d44.793974962386486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a43cefbdeaa99%3A0xc5e67a2e4e2e28a9!2z0J_QtdGC0YDQsCDQmtC-0YfQuNGb0LAgMSwgUGV0cm92xI1pxIc!5e0!3m2!1sen!2srs!4v1773756047266!5m2!1sen!2srs"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) contrast(1.2) opacity(0.8)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:opacity-100 transition-opacity duration-500"
            />

            <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between">
              <span className="font-sans font-medium text-sm text-foreground">Otvori putanju u mapama</span>
              <a href="https://maps.app.goo.gl/eRhTDhMx7996N7TE8" target="_blank" rel="noreferrer" className="w-10 h-10 bg-accent text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
