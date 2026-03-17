import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Reliable images from active Unsplash links (Car detailing related)
const steps = [
  {
    id: '01',
    title: 'Priprema',
    desc: 'Dekontaminacija i dubinsko čišćenje svake pore materijala. Uklanjanje tvrdokornih nečistoća sa svih površina.',
    imgSrc: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2800&auto=format&fit=crop"
  },
  {
    id: '02',
    title: 'Korekcija',
    desc: 'Višestepeno poliranje farova i lakovanih površina. Vraćanje originalnog sjaja bez holograma i mikroogrebotina.',
    imgSrc: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2800&auto=format&fit=crop"
  },
  {
    id: '03',
    title: 'Zaštita',
    desc: 'Zaptivanje slojeva vrhunskim voskovima i keramičkim premazima, za dugotrajan hidrofobni efekat i otpornost na prljavštinu.',
    imgSrc: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2800&auto=format&fit=crop"
  }
];

export default function Proces() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.proces-card');
      
      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="proces" ref={containerRef} className="py-24 md:py-32 bg-[#050508] relative w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="mb-20 text-center md:text-left">
          <p className="font-mono text-accent text-sm mb-4 tracking-widest uppercase">Kako radimo</p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-foreground">
            Sistematizovan <span className="font-drama italic font-normal text-accent">proces</span>.
          </h2>
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {steps.map((step, i) => (
            <article 
              key={step.id} 
              className={`proces-card flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
            >
              {/* Slika */}
              <div className="flex-1 w-full rounded-[2rem] overflow-hidden bg-[#14141A] border border-white/5 relative group aspect-video md:aspect-[4/3] shadow-2xl">
                <img 
                  src={step.imgSrc} 
                  alt={step.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
              </div>
              
              {/* Tekst - Ojačana citljivost */}
              <div className="flex-1 flex flex-col justify-center relative p-4">
                {/* Oznaka broja koja služi kao diskretan bekgraund (opacity 5%) */}
                <span className="font-mono text-[120px] md:text-[180px] leading-none text-white font-bold absolute -translate-y-[15%] -translate-x-8 md:-translate-x-12 opacity-5 select-none pointer-events-none z-0">
                  {step.id}
                </span>
                
                <div className="relative z-10">
                  <span className="font-mono text-xl md:text-2xl text-accent mb-4 inline-block font-medium drop-shadow-md">
                    {step.id}
                  </span>
                  <h3 className="font-sans font-bold text-3xl md:text-5xl text-foreground mb-4 drop-shadow-lg">
                    {step.title}
                  </h3>
                  <p className="font-sans text-foreground/80 text-lg md:text-xl max-w-md leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
