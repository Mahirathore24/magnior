import React from 'react';
import { Link } from 'react-router-dom';

function AIDevelopmentPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10 grid-overlay opacity-60" />
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">AI Development Services</h1>
          <p className="text-lg md:text-xl text-muted">
            Build intelligent, data-driven solutions that automate processes and enhance decision-making.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-light mb-3">Overview</h2>
            <p className="text-muted">
              Magnion Technology Factory provides end-to-end AI development services that help businesses leverage artificial intelligence for efficiency, accuracy, and innovation. Our solutions are designed to integrate seamlessly with existing systems while remaining scalable and secure.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Our AI Capabilities</h3>
            <ul className="space-y-3 text-muted">
              {[
                'AI agents and intelligent assistants',
                'Large Language Model (LLM) based solutions',
                'Computer vision for image and video analysis',
                'Predictive analytics and data modeling',
                'AI-powered automation and integrations'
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
                'Faster decision-making using data insights',
                'Reduced manual effort through automation',
                'Improved customer engagement',
                'Scalable AI systems tailored to business needs'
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
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Talk to Our AI Experts</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">
            Talk to Our AI Experts
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AIDevelopmentPage;
