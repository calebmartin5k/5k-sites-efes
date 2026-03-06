import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Component as EtheralShadow } from '@/components/ui/etheral-shadow';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on background
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // EFES Text horizontal scroll animation
      gsap.to('.efes-bg-text', {
        xPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text reveal animation
      gsap.fromTo(
        '.hero-element',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.5,
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-navy-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-0 scale-110 z-0"
          style={{
            backgroundImage: 'url(/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%) contrast(1.2)',
            clipPath: 'polygon(62% 0, 100% 0, 100% 100%, 46% 100%)',
          }}
        />

        {/* Fire animation on left split panel only */}
        <div className="absolute inset-0 z-10 pointer-events-none" style={{ clipPath: 'polygon(0 0, 62% 0, 46% 100%, 0 100%)' }}>
          <div className="absolute inset-0 bg-navy-dark/80" />
          <div
            className="absolute inset-0"
          >
            <EtheralShadow
              color="rgba(180, 161, 115, 1)"
              animation={{ scale: 68, speed: 90 }}
              noise={{ opacity: 1, scale: 1.15 }}
              sizing="stretch"
              maskScale={1.35}
              maskPosition="center 62%"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/60 via-navy-dark/40 to-navy-dark/15" />
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/50 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div ref={textRef} className="max-w-3xl">
          {/* Status Indicator */}
          <div className="hero-element flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-[10px] font-mono text-gold tracking-[0.2em] uppercase border border-gold/30 px-3 py-1">
              Equipment Status: Active
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="hero-element text-6xl md:text-8xl font-display font-bold text-white leading-[0.9] mb-6 tracking-tighter uppercase">
            Nothing Beats <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">Experience.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-element text-lg md:text-xl text-gray-400 font-mono mb-10 max-w-xl leading-relaxed">
            Get in touch with us today to discuss your emergency equipment needs. Authorized service center for industry-leading brands.
          </p>

          {/* CTAs */}
          <div className="hero-element flex flex-wrap items-center gap-6">
            <a
              href="/contact/"
              className="group relative inline-flex items-center justify-center bg-gold text-navy-dark px-8 py-4 font-mono text-sm font-bold tracking-widest uppercase overflow-hidden transition-all hover:bg-gold-light"
            >
              <span className="relative z-10 flex items-center gap-2">
                Contact Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            <a
              href="/services/"
              className="group inline-flex items-center gap-3 text-white hover:text-gold font-mono text-sm tracking-widest uppercase transition-colors"
            >
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold transition-colors">
                <ChevronDown className="w-4 h-4" />
              </span>
              Explore Services
            </a>
          </div>
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute right-0 bottom-0 translate-y-1/4 translate-x-1/4 z-0 opacity-5 pointer-events-none select-none">
        <span className="efes-bg-text inline-block text-[30vw] font-display font-bold leading-none text-white whitespace-nowrap">EFES</span>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-24 left-6 w-4 h-4 border-t border-l border-gold/50 z-20" />
      <div className="absolute top-24 right-6 w-4 h-4 border-t border-r border-gold/50 z-20" />
      <div className="absolute bottom-6 left-6 w-4 h-4 border-b border-l border-gold/50 z-20" />
      <div className="absolute bottom-6 right-6 w-4 h-4 border-b border-r border-gold/50 z-20" />
    </section>
  );
}
