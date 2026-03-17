import { useEffect, useRef } from 'react';
import gsap from 'gsap';
export default function Hero({ onOpenModal }) {
  const containerRef = useRef(null);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const textRef3 = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        [textRef1.current, textRef2.current, textRef3.current, btnRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.2
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100dvh] flex items-end pb-24 md:pb-32 overflow-hidden"
    >
      {/* Background Image Setup */}
      <div
        className="absolute inset-0 w-full h-full z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2940&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'scale(1.05)' // Subtle scale for breathing room
        }}
      />

      {/* Gradient Overlay for Text Readability - Midnight Luxe */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-background/60 to-transparent/10 mix-blend-multiply" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

      {/* Content Container - Bottom Left Third */}
      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-4 flex justify-start">
        <div className="w-full px-6 max-w-4xl flex flex-col items-start gap-4">

          <div className="flex flex-col mb-4">
          <h1 className="flex flex-col">
            <span
              ref={textRef1}
              className="font-sans font-bold text-4xl mb-[-0.2em] md:text-5xl lg:text-6xl tracking-tight text-foreground block"
            >
              Savršenstvo u svakom
            </span>
            <span
              ref={textRef2}
              className="font-extrabold tracking-tighter text-7xl md:text-8xl lg:text-9xl text-accent -ml-1 pr-6 block"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              detalju.
            </span>
          </h1>
        </div>

          <p
            ref={textRef3}
            className="font-sans font-normal text-slate max-w-xl text-lg md:text-xl leading-relaxed mt-2 mb-6"
            style={{ color: '#D4D4DB' }} // slightly lighter text for description readability
          >
            Od premium detailinga i dubinskog pranja do poliranja farova. Vraćamo fabrički sjaj uz pažnju koju pruža samo porodični biznis.
          </p>

          <div ref={btnRef}>
            <button
              onClick={onOpenModal}
              className="magnetic-btn bg-accent text-background px-8 py-4 rounded-full text-base font-semibold tracking-wide flex items-center gap-2 hover:shadow-lg hover:shadow-[rgba(201,168,76,0.3)] transition-all"
            >
              <span>Zakaži termin</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
