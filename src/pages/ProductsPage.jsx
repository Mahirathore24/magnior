import React from 'react';
import { Link } from 'react-router-dom';
import { BsStars } from 'react-icons/bs';

const products = [
  {
    name: 'WiredStore',
    description: 'Ready-to-launch single-vendor e-commerce platform for businesses that want to sell online quickly and efficiently.',
    path: '/products/wiredstore'
  },
  {
    name: 'GemTrace',
    description: 'Secure QR-based digital certificate platform for gemstone verification.',
    path: '/products/gemtrace'
  },
  {
    name: 'DineOps',
    description: 'All-in-one restaurant management system with POS billing and real-time table control.',
    path: '/products/dineops'
  }
];

function ProductsPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-60" />
          <div className="absolute top-16 right-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl floating-orb" />
        </div>
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs uppercase tracking-[0.36em] text-accent/80 mb-6">
            <BsStars /> Products
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-6">Our Products</h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            Innovative products designed to improve efficiency, engagement, and business performance.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.name} className="glass-card rounded-2xl p-6 premium-border hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300">
              <h3 className="text-xl font-semibold text-light mb-3">{product.name}</h3>
              <p className="text-muted text-sm mb-6">{product.description}</p>
              <Link to={product.path} className="case-link">
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductsPage;
