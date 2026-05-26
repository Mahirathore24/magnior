import React from 'react';
import { Link } from 'react-router-dom';

function CloudIntegrationPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10 grid-overlay opacity-60" />
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">Cloud & Integration Services</h1>
          <p className="text-lg md:text-xl text-muted">
            Scalable, secure, and connected digital ecosystems.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-light mb-3">Overview</h2>
            <p className="text-muted">
              We help businesses move to the cloud and integrate systems for better performance, reliability, and scalability.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Our Cloud Services</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Cloud deployment and management',
                'API and third-party integrations',
                'System connectivity',
                'Infrastructure optimization'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Business Impact</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Improved system performance',
                'Enhanced scalability',
                'Reduced operational complexity'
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
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Move to Cloud</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">
            Move to Cloud
          </Link>
        </div>
      </section>
    </div>
  );
}

export default CloudIntegrationPage;
