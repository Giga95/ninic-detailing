import React, { useState } from 'react';

const faqs = [
  {
    q: "Koliko dugo traje dubinsko pranje automobila?",
    a: "Obično između 4 i 6 sati, u zavisnosti od nivoa zaprljanosti enterijera i materijala (tkanina, koža, alkantara). Vozilo uvek vraćamo potpuno suvo."
  },
  {
    q: "Da li radite poliranje svih vrsta farova?",
    a: "Da, radimo mašinsko poliranje svih plastičnih farova i štop svetala. Na kraju svakog procesa obavezno nanosimo keramički premaz ili UV zaštitu."
  },
  {
    q: "Šta podrazumeva vaša keramička zaštita?",
    a: "Keramička zaštita je tečni polimer koji se vezuje za lak vašeg automobila na molekularnom nivou, stvarajući samočisteći i vodoodbojni sloj (hidrofobnost) koji traje od 1 do 5 godina, zavisno od izabranog paketa."
  },
  {
    q: "Da li je potrebno zakazati termin unapred?",
    a: "Da, zbog same prirode detailinga gde se svakom vozilu posvećujemo maksimalno, radimo isključivo na zakazivanje. Predlažemo da termin potvrdite bar par dana unapred."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#0A0A0F] relative w-full overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-1 gap-12">
        
        <div className="text-center md:text-left mb-8 md:mb-0">
          <p className="font-mono text-accent text-sm mb-4 tracking-widest uppercase">Odgovori</p>
          <h2 className="font-sans font-bold text-3xl md:text-5xl lg:text-5xl text-foreground">
            Često postavljana <span className="font-drama italic font-normal text-accent">pitanja</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div 
                key={i} 
                className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-accent/40 bg-accent/5' : 'border-white/5 bg-[#14141A] hover:border-white/20'}`}
              >
                <button 
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full text-left px-6 py-5 flex items-center justify-between font-bold text-foreground focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  <div className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-300 ${isOpen ? 'border-accent text-accent rotate-180 bg-accent/10' : 'border-white/10 text-slate bg-white/5'}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </button>
                
                <div 
                  id={`faq-answer-${i}`}
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
