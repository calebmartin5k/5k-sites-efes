/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Announcement from './components/Announcement';
import ProductsGrid from './components/ProductsGrid';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-dark text-white selection:bg-gold selection:text-navy-dark">
      <Header />
      <main>
        <Hero />
        <Announcement />
        <ProductsGrid />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
