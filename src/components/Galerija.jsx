import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Guaranteed active Unsplash IDs for car detailing
const images = [
  "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1170&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1170&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1170&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?q=80&w=687&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1608259243654-70c070e0f6ed?q=80&w=687&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1708805283017-c662be2c7a44?q=80&w=735&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1694678505383-676d78ea3b96?q=80&w=1170&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1694025893767-9a212606fbc5?q=80&w=1172&auto=format&fit=crop"
];

export default function Galerija() {
  const containerRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = useCallback((e) => {
    if (e) e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % images.length);
  }, []);

  const prevImage = useCallback((e) => {
    if (e) e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
  }, []);

  // Handle keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, nextImage, prevImage]);

  return (
    <>
      <section id="galerija" ref={containerRef} className="py-24 md:py-32 bg-background relative w-full overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">

          <div className="mb-16">
            <p className="font-mono text-accent text-sm mb-4 tracking-widest uppercase">Portfolio</p>
            <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-foreground">
              Završni <span className="font-drama italic font-normal text-accent">sjaj</span>.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {images.slice(0, visibleCount).map((src, i) => (
              <div
                key={i}
                onClick={() => openLightbox(i)}
                className={`gallery-item relative rounded-[1.5rem] overflow-hidden group border border-white/5 cursor-pointer`}
              >
                <div className="aspect-square w-full h-full relative">
                  <img
                    src={src}
                    alt={`Galerija slika ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                    <div className="text-white bg-black/50 p-3 rounded-full backdrop-blur-sm opacity-0 scale-75 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-100">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" /></svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < images.length && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => setVisibleCount(prev => Math.min(prev + 9, images.length))}
                className="magnetic-btn bg-accent text-background px-8 py-3 rounded-full text-base font-semibold tracking-wide flex items-center gap-2 hover:shadow-lg hover:shadow-[rgba(201,168,76,0.5)] transition-all focus:outline-none"
              >
                <span>Učitaj još</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/50 hover:bg-black/80 p-3 rounded-full backdrop-blur-md z-50"
            onClick={closeLightbox}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>

          {/* Prev Button */}
          <button
            className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-4 md:p-6 rounded-full backdrop-blur-md z-50 group hover:scale-105"
            onClick={prevImage}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:-translate-x-1 transition-transform"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          {/* Main Image Container */}
          <div className="relative w-full h-full max-w-6xl p-4 md:p-12 flex items-center justify-center">
            <img
              src={images[lightboxIndex]}
              alt="Uvećana slika"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300 pointer-events-none"
            />

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white/70 text-sm font-mono shadow-xl">
              {lightboxIndex + 1} / {images.length}
            </div>
          </div>

          {/* Next Button */}
          <button
            className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-4 md:p-6 rounded-full backdrop-blur-md z-50 group hover:scale-105"
            onClick={nextImage}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
