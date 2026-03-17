import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Using more appropriate before/after photos (car interior/exterior comparison logic)
const pairs = [
  {
    name: "Dubinsko Pranje",
    // Using standard working images (Simulating dirty vs clean or similar shots)
    before: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2800&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2800&auto=format&fit=crop"
  },
  {
    name: "Poliranje",
    before: "https://images.unsplash.com/photo-1657655914656-453ce9ee519d?q=80&w=1170&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2800&auto=format&fit=crop"
  },
  {
    name: "Čišćenje Felni",
    before: "https://images.unsplash.com/photo-1565381169814-50def2eb0387?q=80&w=1167&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1708805283017-c662be2c7a44?q=80&w=1935&auto=format&fit=crop"
  }
];

export default function PreIPosle() {
  const [sliderPos, setSliderPos] = useState(50);
  const [activePair, setActivePair] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const sliderRef = useRef(null);

  const handlePointerMove = useCallback((clientX) => {
    if (!isDragging || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPos(percent);
  }, [isDragging]);

  useEffect(() => {
    const handleGlobalMouseMove = (e) => handlePointerMove(e.clientX);
    const handleGlobalTouchMove = (e) => handlePointerMove(e.touches[0].clientX);
    const handleGlobalMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('touchmove', handleGlobalTouchMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);
      window.addEventListener('touchend', handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('touchmove', handleGlobalTouchMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, [isDragging, handlePointerMove]);

  const currentPair = pairs[activePair];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".slider-container", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="preiposle" ref={containerRef} className="py-24 md:py-32 bg-[#0A0A0F] relative w-full overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col items-center">

        <div className="text-center mb-16">
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-5xl text-foreground mb-4">
            Pre & <span className="font-sans text-accent">Posle</span>
          </h2>
          <p className="text-slate text-lg">Rezultat koji se vidi.<br />Kvalitet koji se oseća.</p>
        </div>

        <div className="w-full max-w-4xl slider-container">
          <div
            ref={sliderRef}
            className="relative w-full aspect-[4/3] md:aspect-video rounded-[2rem] overflow-hidden select-none shadow-2xl border border-white/10"
          >
            {/* After Image (Background) */}
            <img
              src={currentPair.after}
              alt="Automobil nakon detailing tretmana"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              draggable="false"
            />
            <div className="absolute top-4 right-4 bg-background/60 backdrop-blur text-accent px-3 py-1 rounded-full text-xs font-bold font-mono tracking-widest z-10 pointer-events-none border border-accent/20 shadow-[0_0_15px_rgba(201,168,76,0.3)]">
              POSLE
            </div>

            {/* Before Image (Foreground, Clipped) */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
              style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
            >
              <img
                src={currentPair.before}
                alt="Automobil pre pranja i poliranja"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8] contrast-[0.9]"
                style={{ width: '100%', maxWidth: '100%', minWidth: '100%' }}
                draggable="false"
              />
              <div className="absolute top-4 left-4 bg-background/60 backdrop-blur text-slate px-3 py-1 rounded-full text-xs font-bold font-mono tracking-widest border border-white/10 pointer-events-none">
                PRE
              </div>
            </div>

            {/* Slider Handle (Interactive) */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white hover:bg-white/90 cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 transition-colors flex items-center justify-center group"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
              role="slider"
              aria-label="Prevuci za poređenje slika"
              aria-valuenow={Math.round(sliderPos)}
              aria-valuemin="0"
              aria-valuemax="100"
              tabIndex="0"
            >
              <div className="w-10 h-10 bg-white rounded-full text-black flex items-center justify-center shadow-lg border-4 border-[#0A0A0F] group-hover:scale-110 transition-transform">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l-6-6 6-6M15 18l6-6-6-6" /></svg>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2 md:gap-4">
            {pairs.map((pair, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActivePair(idx);
                  setSliderPos(50); // Reset position on change
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activePair === idx
                  ? 'bg-accent text-[#0A0A0F] shadow-[0_0_15px_rgba(201,168,76,0.5)]'
                  : 'bg-[#14141A] text-slate hover:bg-white/10 hover:text-foreground border border-white/5'
                  }`}
              >
                {pair.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
