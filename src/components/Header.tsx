import React, { useEffect, useRef } from 'react';
import { Phone, Mail, Menu, X, ChevronDown } from 'lucide-react';
import { gsap } from 'gsap';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${
        isScrolled ? 'bg-navy-dark/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex-shrink-0 relative z-10 bg-white/5 p-2 rounded backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
          <img
            src="https://efesinc.com/wp-content/uploads/2024/12/EFESLogo-small.png"
            alt="Eastern Fire Equipment Services"
            className="h-10 w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/about-us/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors tracking-widest uppercase">About EFES</a>
          <a href="/services/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors tracking-widest uppercase">Services</a>
          <div className="relative group">
            <a href="/products/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors tracking-widest uppercase flex items-center gap-1">
              Products <ChevronDown className="w-4 h-4" />
            </a>
            {/* Dropdown */}
            <div className="absolute top-full left-0 mt-4 w-64 bg-surface-light border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-xl">
              <div className="p-2 flex flex-col gap-1">
                <a href="/products/truckmans-choice/" className="text-xs font-mono text-gray-400 hover:text-gold hover:bg-white/5 p-3 transition-colors">Truckman's Choice Saws</a>
                <a href="/products/headsets/" className="text-xs font-mono text-gray-400 hover:text-gold hover:bg-white/5 p-3 transition-colors">Headset Systems</a>
                <a href="/products/rescue-saw-parts/" className="text-xs font-mono text-gray-400 hover:text-gold hover:bg-white/5 p-3 transition-colors">Rescue Saw Parts</a>
                <a href="/products/custom-skid-units/" className="text-xs font-mono text-gray-400 hover:text-gold hover:bg-white/5 p-3 transition-colors">Custom Skid Units</a>
                <a href="/products/vp-racing-fuel/" className="text-xs font-mono text-gray-400 hover:text-gold hover:bg-white/5 p-3 transition-colors">Fuel (VP Racing)</a>
              </div>
            </div>
          </div>
          <a href="/contact/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors tracking-widest uppercase">Contact Us</a>
        </nav>

        {/* Contact & CTA */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono text-gold tracking-widest uppercase mb-1">24/7 Support</span>
            <a href="tel:800-504-2044" className="flex items-center gap-2 text-white hover:text-gold transition-colors">
              <Phone className="w-4 h-4 text-gold" />
              <span className="font-mono text-sm">(800) 504-2044</span>
            </a>
          </div>
          <a
            href="/contact/"
            className="border border-gold text-gold hover:bg-gold hover:text-navy-dark px-6 py-3 text-xs font-mono tracking-widest uppercase transition-all duration-300"
          >
            Request Quote
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2 relative z-10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-navy-dark/95 backdrop-blur-xl z-0 transition-transform duration-500 flex flex-col justify-center items-center ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col items-center gap-8">
          <a href="/about-us/" className="text-xl font-display text-white hover:text-gold transition-colors">About EFES</a>
          <a href="/services/" className="text-xl font-display text-white hover:text-gold transition-colors">Services</a>
          <a href="/products/" className="text-xl font-display text-white hover:text-gold transition-colors">Products</a>
          <a href="/contact/" className="text-xl font-display text-white hover:text-gold transition-colors">Contact Us</a>
          <div className="w-12 h-px bg-white/20 my-4"></div>
          <a href="tel:800-504-2044" className="text-lg font-mono text-gold">(800) 504-2044</a>
        </nav>
      </div>
    </header>
  );
}
