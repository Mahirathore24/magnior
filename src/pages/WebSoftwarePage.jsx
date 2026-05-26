import React, { useState } from 'react';
import CaseStudyCard from '../components/CaseStudyCard';
import { webSoftwareCaseStudies } from '../data/webSoftwareCaseStudies';

function WebSoftwarePage() {
  const [visibleCount, setVisibleCount] = useState(9);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-96 flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary to-primary py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center reveal reveal-up">
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6">Web & Software Excellence</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Websites, Platforms, Applications, Custom Software. Explore 25 transformative digital solutions we've built for innovative businesses.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 reveal reveal-zoom">
            {[
              { number: '25', label: 'Projects Delivered' },
              { number: '150+', label: 'Features Built' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '$10M+', label: 'Business Impact' }
            ].map((stat, idx) => (
              <div key={idx} className="glass rounded-xl p-6 text-center hover:bg-accent/10 transition-all duration-300">
                <div className="text-2xl md:text-3xl font-bold text-accent mb-2">{stat.number}</div>
                <p className="text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 reveal reveal-left">
            <h2 className="text-4xl font-bold text-light mb-4">Our Web & Software Portfolio</h2>
            <p className="text-muted text-lg">Complete digital solutions spanning e-commerce, SaaS, marketplaces, and custom software</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webSoftwareCaseStudies.slice(0, visibleCount).map((caseStudy, idx) => (
              <div key={caseStudy.id} className={`reveal ${idx % 5 === 0 ? 'reveal-up' : idx % 5 === 1 ? 'reveal-left' : idx % 5 === 2 ? 'reveal-right' : idx % 5 === 3 ? 'reveal-zoom' : 'reveal-rotate'}`}>
                <CaseStudyCard caseStudy={caseStudy} category="Web & Software" />
              </div>
            ))}
          </div>

          {visibleCount < webSoftwareCaseStudies.length && (
            <div className="mt-8 text-center reveal reveal-up">
              <button
                onClick={() => setVisibleCount((count) => Math.min(count + 9, webSoftwareCaseStudies.length))}
                className="px-7 py-3 rounded-full bg-accent text-primary font-semibold hover:brightness-110 transition-all duration-300"
              >
                Load More Web & Software Case Studies
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Category Filter Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-light mb-8 text-center reveal reveal-right">Project Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 reveal reveal-rotate">
            {[
              { icon: '🛍️', title: 'E-commerce', count: '8 projects' },
              { icon: '🏢', title: 'Enterprise', count: '6 projects' },
              { icon: '🎓', title: 'Education', count: '3 projects' },
              { icon: '⚙️', title: 'SaaS', count: '8 projects' }
            ].map((cat, idx) => (
              <div key={idx} className="glass rounded-xl p-6 text-center hover:bg-accent/10 transition-all duration-300">
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h4 className="text-lg font-bold text-light mb-1">{cat.title}</h4>
                <p className="text-muted text-sm">{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center glass rounded-2xl p-12 reveal reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-6">Ready to Build Your Digital Solution?</h2>
          <p className="text-muted mb-8 text-lg">
            Let's discuss how we can create a custom web or software solution that drives business growth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://cal.id/sakethram"
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white rounded-full font-semibold hover:brightness-110 transition-all duration-300 hover:shadow-lg hover:shadow-sky-400/30"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call
            </a>
            <a
              href="/case-studies"
              className="px-8 py-4 glass rounded-full font-semibold text-light hover:bg-accent/20 transition-all duration-300"
            >
              Case Studies
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WebSoftwarePage;
