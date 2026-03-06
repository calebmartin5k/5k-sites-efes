import React from 'react';
import { Facebook, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <a href="/" className="inline-block mb-6 bg-white/5 p-3 rounded border border-white/10 hover:bg-white/10 transition-colors">
              <img 
                src="https://efesinc.com/wp-content/uploads/2024/12/EFESLogo-small.png" 
                alt="Eastern Fire Equipment Services" 
                className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
              />
            </a>
            <p className="text-sm font-mono text-gray-500 mb-6">
              Authorized service center for emergency equipment, keeping first responders in service.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/easternfireequipment" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="/about-us/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">About EFES</a></li>
              <li><a href="/services/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Services</a></li>
              <li><a href="/products/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Products</a></li>
              <li><a href="/contact/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest mb-6">Products</h4>
            <ul className="space-y-4">
              <li><a href="/products/truckmans-choice/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Truckman's Choice Saws</a></li>
              <li><a href="/products/headsets/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Headset Systems</a></li>
              <li><a href="/products/rescue-saw-parts/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Rescue Saw Parts</a></li>
              <li><a href="/products/custom-skid-units/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Custom Skid Units</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm font-mono text-gray-400">440 Oak Street,<br />Lemoyne, PA 17043<br />United States</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:800-504-2044" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">(800) 504-2044</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href="/contact/" className="text-sm font-mono text-gray-400 hover:text-gold transition-colors">Contact Form</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-gray-600">
            © {new Date().getFullYear()} Eastern Fire Equipment Services. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">Service Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
