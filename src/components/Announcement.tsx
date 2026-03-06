import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, AlertTriangle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Announcement() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".announcement-element", 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-navy-dark relative overflow-hidden border-t border-white/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
           style={{
             backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
             backgroundSize: '32px 32px'
           }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Column */}
          <div className="lg:col-span-5 announcement-element">
            <div className="relative group overflow-hidden border border-white/10 p-2 bg-surface-light">
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img 
                src="https://efesinc.com/wp-content/uploads/2025/10/ROTO-RAYS-MAGNET-DESIGN-2-scaled.jpg" 
                alt="Roto Rays" 
                className="w-full h-auto object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
              />
              
              {/* Technical Overlays */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-navy-dark/80 backdrop-blur-sm px-3 py-1 border border-gold/30">
                <AlertTriangle className="w-3 h-3 text-gold" />
                <span className="text-[10px] font-mono text-gold tracking-widest uppercase">Acquisition</span>
              </div>
              
              <div className="absolute bottom-4 right-4 z-20">
                <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">ID: RR-2025</span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 lg:pl-12">
            <div className="announcement-element mb-6 flex items-center gap-4">
              <div className="h-px w-12 bg-gold" />
              <span className="text-xs font-mono text-gold tracking-[0.2em] uppercase">Company Acquisition</span>
            </div>
            
            <h2 className="announcement-element text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight uppercase">
              EFES Acquires <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">Roto Rays</span> Iconic Emergency Warning Light
            </h2>
            
            <div className="announcement-element space-y-6 text-gray-400 font-mono text-sm leading-relaxed border-l-2 border-white/10 pl-6">
              <p>
                We are proud to announce that we now hold the exclusive manufacturing and licensing rights to the legendary Roto-Rays® rotating warning light — a name trusted by firefighters and first responders for decades.
              </p>
              <p>
                Production is officially underway right here in Lemoyne, PA, keeping this American-made icon alive and spinning for generations to come.
              </p>
              
              <blockquote className="border-l-2 border-gold pl-4 py-2 my-8 bg-surface-light/50 text-gray-300 italic">
                Stay tuned — we'll be adding more photos, videos, and product updates to our website in the coming weeks as we continue to grow the Roto-Rays legacy under EFES.
              </blockquote>
            </div>
            
            <div className="announcement-element mt-10">
              <a 
                href="https://efesinc.com/wp-content/uploads/2025/10/Roto-Rays-Press-Release-10-07-25.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-gold hover:text-white font-mono text-sm tracking-widest uppercase transition-colors"
              >
                <span className="w-10 h-10 rounded-full border border-gold flex items-center justify-center group-hover:bg-gold group-hover:text-navy-dark transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </span>
                Read Press Release
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
