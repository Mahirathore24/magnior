import React, { useState } from 'react';
import CaseStudyCard from '../components/CaseStudyCard';
import { digitalMarketingCaseStudies } from '../data/digitalMarketingCaseStudies';

function DigitalMarketingPage() {
  const [visibleCount, setVisibleCount] = useState(2);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-96 flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary to-primary py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center reveal reveal-up">
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6">Digital Marketing Excellence</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Campaigns, Branding, Social Media, Ads, Reputation Management. Discover how we've transformed brands through strategic digital initiatives.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 reveal reveal-zoom">
            {[
              { number: '4', label: 'Featured Campaigns' },
              { number: '100%', label: 'ROI Growth' },
              { number: '5000+', label: 'Engagements' },
              { number: '50+', label: 'Clients Reached' }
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
            <h2 className="text-4xl font-bold text-light mb-4">Our Digital Marketing Success Stories</h2>
            <p className="text-muted text-lg">Strategic campaigns and brand transformations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {digitalMarketingCaseStudies.slice(0, visibleCount).map((caseStudy, idx) => (
              <div key={caseStudy.id} className={idx % 2 === 0 ? 'reveal reveal-right' : 'reveal reveal-rotate'}>
                <CaseStudyCard caseStudy={caseStudy} category="Digital Marketing" />
              </div>
            ))}
          </div>

          {visibleCount < digitalMarketingCaseStudies.length && (
            <div className="mt-8 text-center reveal reveal-up">
              <button
                onClick={() => setVisibleCount(digitalMarketingCaseStudies.length)}
                className="px-7 py-3 rounded-full bg-accent text-primary font-semibold hover:brightness-110 transition-all duration-300"
              >
                Load All Digital Case Studies
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary">
        <div className="max-w-4xl mx-auto text-center glass rounded-2xl p-12 reveal reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-6">Ready to Transform Your Brand?</h2>
          <p className="text-muted mb-8 text-lg">
            Let's discuss how we can create a digital marketing strategy that drives growth and engagement for your business.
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

export default DigitalMarketingPage;
