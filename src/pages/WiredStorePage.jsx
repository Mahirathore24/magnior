import React from 'react';
import { Link } from 'react-router-dom';

function WiredStorePage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10 grid-overlay opacity-60" />
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">WiredStore</h1>
          <p className="text-lg md:text-xl text-muted">
            Ready-to-launch single-vendor e-commerce platform for businesses that want to sell online quickly and efficiently.
          </p>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center mt-6">Request Demo</Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-light mb-3">A Complete E-Commerce Solution for Growing Businesses</h2>
            <p className="text-muted">
              WiredStore is a ready-made single-vendor e-commerce platform built to help businesses quickly establish an online presence. Designed with performance, scalability, and ease of use in mind, the platform allows retailers to manage products, customers, and orders from a single dashboard.
            </p>
            <p className="text-muted mt-4">
              Whether you are launching a new online store or upgrading an existing system, WiredStore provides the essential tools required to run a professional and reliable e-commerce business.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Key Features</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Product Management – Easily add, edit, and organize products with categories, pricing, and stock tracking.',
                'Order & Payment Processing – Secure order management with integrated payment handling.',
                'Customer Management – Maintain customer profiles, order history, and engagement data.',
                'Admin Dashboard – Centralized control panel to manage products, orders, and store analytics.',
                'Mobile-Responsive Design – Optimized shopping experience across desktop, tablet, and mobile devices.'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Business Benefits</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Launch an online store faster with a ready-made solution',
                'Reduce development costs with a pre-built platform',
                'Easily manage store operations from a single dashboard',
                'Provide customers with a smooth and reliable shopping experience'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Ideal For</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Retail businesses',
                'Local shops expanding online',
                'Startup e-commerce brands',
                'Businesses looking for a quick digital storefront'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto text-center glass-premium rounded-3xl p-10">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Ready to Launch Your Online Store?</h2>
          <p className="text-muted mb-6">Get started with WiredStore and bring your products online.</p>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">Request Demo</Link>
        </div>
      </section>
    </div>
  );
}

export default WiredStorePage;
