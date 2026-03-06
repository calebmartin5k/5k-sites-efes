import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wrench, Shield, Headphones, Settings } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: 'Carbide Chain Repair', icon: Wrench, link: '/products/rescue-saw-parts/' },
  { name: 'Rescue Saw Service', icon: Settings, link: '/services/' },
  { name: 'Firecom Headset Repair', icon: Headphones, link: '/services/' },
  { name: 'Rescue Saw Parts', icon: Shield, link: '/products/truckmans-choice/' }
];

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".cta-element", 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-32 bg-navy-dark overflow-hidden border-t border-b border-white/5">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://efesinc.com/wp-content/uploads/2024/11/customers-banner.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%) contrast(1.2)'
          }}
        />
        <div className="absolute inset-0 bg-navy-dark/80 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="cta-element inline-flex items-center gap-2 mb-8 border border-gold/30 px-4 py-1.5 bg-navy-dark/50 backdrop-blur-sm">
          <div className="w-2 h-2 bg-gold animate-pulse" />
          <span className="text-[10px] font-mono text-gold tracking-widest uppercase">Maintenance Division</span>
        </div>

        <h2 className="cta-element text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tighter">
          Getting You Back <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">In Service.</span>
        </h2>

        <p className="cta-element text-xl text-gray-300 font-mono mb-12 max-w-3xl mx-auto leading-relaxed">
          Fire equipment services you can depend on. Authorized service center for Cutters Edge, Husqvarna, Truckman's Choice, and Firecom.
        </p>

        {/* Service Links Grid */}
        <div className="cta-element grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10 mb-16 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <a 
              key={index}
              href={service.link}
              className="group bg-surface-light p-6 flex flex-col items-center justify-center text-center hover:bg-gold transition-colors duration-300"
            >
              <service.icon className="w-6 h-6 text-gold mb-4 group-hover:text-navy-dark transition-colors" />
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest group-hover:text-navy-dark transition-colors">
                {service.name}
              </span>
            </a>
          ))}
        </div>

        <div className="cta-element">
          <a 
            href="/services/" 
            className="inline-flex items-center justify-center bg-gold text-navy-dark px-10 py-5 font-mono text-sm font-bold tracking-widest uppercase hover:bg-gold-light transition-colors"
          >
            Explore Equipment Services
          </a>
        </div>
      </div>
    </section>
  );
}
