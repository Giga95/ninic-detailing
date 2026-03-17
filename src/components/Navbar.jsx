import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 w-full">
        <nav
          ref={navRef}
          aria-label="Glavna navigacija"
          className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 ease-out origin-center ${scrolled
            ? 'bg-background/80 backdrop-blur-xl border border-accent/30 shadow-[0_0_30px_rgba(212,175,55,0.15)] w-full max-w-6xl'
            : 'bg-background/40 backdrop-blur-md border border-white/10 shadow-xl w-full max-w-[90rem]'
            }`}
        >
          <a href="#" onClick={scrollToTop} aria-label="Početna strana" className="flex items-center gap-2 group cursor-pointer">
            {/* Logo brand */}
            <span className="font-sans font-bold text-xl md:text-2xl tracking-tight uppercase group-hover:text-accent transition-colors">
              Ninić
            </span>
            <span className="font-drama italic text-accent opacity-90 lowercase text-xl md:text-1xl">
              detailing
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <li>
              <a href="#proces" className="hover-lift block hover:text-accent transition-colors">
                Proces
              </a>
            </li>
            <li>
              <a href="#usluge" className="hover-lift block hover:text-accent transition-colors">
                Usluge
              </a>
            </li>
            <li>
              <a href="#preiposle" className="hover-lift block hover:text-accent transition-colors">
                Galerija
              </a>
            </li>
            <li>
              <a href="#faq" className="hover-lift block hover:text-accent transition-colors">
                FAQ
              </a>
            </li>
            <li>
              <a href="#kontakt" className="hover-lift block hover:text-accent transition-colors">
                Kontakt
              </a>
            </li>
          </ul>

          <button
            onClick={onOpenModal}
            className="magnetic-btn bg-accent text-background px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide"
          >
            <span>Zakaži termin</span>
          </button>
        </nav>
      </header>
    </>
  );
}
