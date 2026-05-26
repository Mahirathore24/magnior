import React from 'react';
import { Link } from 'react-router-dom';

function MobileHybridDevelopmentPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10 grid-overlay opacity-60" />
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">Mobile & Hybrid App Development</h1>
          <p className="text-lg md:text-xl text-muted">
            High-performance mobile applications for modern users.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-light mb-3">Overview</h2>
            <p className="text-muted">
              We build mobile and hybrid applications that deliver consistent performance and seamless user experience across platforms, helping businesses reach users faster and smarter.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Our Services</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Hybrid and cross-platform app development',
                'Mobile-first UI/UX design',
                'API and backend integration',
                'App maintenance and upgrades'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Benefits</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Faster time to market',
                'Cost-effective cross-platform development',
                'Secure and scalable architecture'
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
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Build Your App</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">
            Build Your App
          </Link>
        </div>
      </section>
    </div>
  );
}

export default MobileHybridDevelopmentPage;
