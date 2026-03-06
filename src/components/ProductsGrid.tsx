import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Settings, ShieldAlert, Wrench, Fuel } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: '01',
    title: 'Custom Skid Units',
    desc: 'Engineered for rapid response and maximum efficiency in critical situations.',
    image: 'https://efesinc.com/wp-content/uploads/2024/11/Homepage-Blue-Mountain-1024x1024.jpg',
    logo: 'https://efesinc.com/wp-content/uploads/2024/12/BMSHoriz3Color.png',
    link: '/products/custom-skid-units/',
    icon: Settings
  },
  {
    id: '02',
    title: 'Truckman\'s Choice',
    desc: 'Fire rescue saws built for the most demanding environments.',
    image: 'https://efesinc.com/wp-content/uploads/2024/11/truckmans-300x225.png',
    logo: 'https://efesinc.com/wp-content/uploads/2024/12/TCHatFrontColor-300x112.png',
    link: '/products/truckmans-choice/',
    icon: ShieldAlert
  },
  {
    id: '03',
    title: 'Headset Systems',
    desc: 'Clear communication when it matters most. Authorized Firecom center.',
    image: 'https://efesinc.com/wp-content/uploads/2024/12/chief-firecom-300x300.jpg',
    logo: null,
    link: '/products/headsets/',
    icon: Settings // Placeholder icon
  },
  {
    id: '04',
    title: 'Rescue Saw Parts',
    desc: 'Genuine parts and carbide chains to keep your equipment running.',
    image: 'https://efesinc.com/wp-content/uploads/2024/11/Homepage-Husqvarna-Pick-Best-One-1-300x300.jpg',
    logo: 'https://efesinc.com/wp-content/uploads/2024/11/Husqvarna-logo-KO-300x198.png',
    link: '/products/rescue-saw-parts/',
    icon: Wrench
  }
];

export default function ProductsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".product-card", 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-surface relative overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-4 h-4 text-gold" />
              <span className="text-[10px] font-mono text-gold tracking-widest uppercase">Equipment Categories</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase leading-none">
              Industrial <br />
              <span className="text-gray-600">Applications</span>
            </h2>
          </div>
          <div className="max-w-sm text-right">
            <p className="text-sm font-mono text-gray-400">
              Deployment of state-of-the-art equipment for specialized emergency operations.
            </p>
            <div className="flex justify-end gap-1 mt-4">
              <div className="w-2 h-2 bg-gold" />
              <div className="w-2 h-2 bg-gold/50" />
              <div className="w-2 h-2 bg-gold/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {products.map((product, index) => (
            <a 
              key={product.id}
              href={product.link}
              className="product-card group relative bg-surface-light p-8 flex flex-col justify-between min-h-[400px] overflow-hidden transition-colors hover:bg-navy-dark"
            >
              {/* Background Image (Hover) */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-0"
                style={{
                  backgroundImage: `url(${product.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'grayscale(100%)'
                }}
              />

              {/* Top Section */}
              <div className="relative z-10 flex justify-between items-start mb-12">
                <div className="w-12 h-12 bg-navy-dark border border-white/10 flex items-center justify-center group-hover:border-gold/50 transition-colors">
                  <product.icon className="w-5 h-5 text-gold" />
                </div>
                <span className="text-[10px] font-mono text-gold tracking-widest">{product.id} //</span>
              </div>

              {/* Content */}
              <div className="relative z-10 flex-grow flex flex-col justify-end">
                {product.logo && (
                  <img 
                    src={product.logo} 
                    alt={product.title} 
                    className="h-8 w-auto object-contain mb-6 opacity-50 group-hover:opacity-100 transition-opacity filter grayscale group-hover:grayscale-0"
                  />
                )}
                <h3 className="text-xl font-display font-bold text-white uppercase mb-4 group-hover:text-gold transition-colors">
                  {product.title}
                </h3>
                <p className="text-xs font-mono text-gray-400 mb-8 line-clamp-3">
                  {product.desc}
                </p>
                
                {/* Footer */}
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10 group-hover:border-gold/30 transition-colors">
                  <span className="text-[10px] font-mono text-gold tracking-widest uppercase">[View_Details]</span>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-gold transition-colors" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
