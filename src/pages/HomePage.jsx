import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CaseStudyCard from '../components/CaseStudyCard';
import ScrollReveal from '../components/ScrollReveal';
import { homeCaseStudiesPreview } from '../data/homeCaseStudiesPreview';

function HomePage() {
  const allCaseStudies = useMemo(
    () => homeCaseStudiesPreview,
    []
  );
  const [ready, setReady] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    const schedule =
      window.requestIdleCallback ||
      ((cb) => {
        return setTimeout(cb, 120);
      });

    const id = schedule(() => setReady(true));
    return () => {
      if (window.cancelIdleCallback && typeof id === 'number') {
        window.cancelIdleCallback(id);
      } else {
        clearTimeout(id);
      }
    };
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <ScrollReveal effect="up" className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-light mb-6 leading-tight">
            Transforming Businesses Through
            <span className="gradient-text block mt-2">Digital & Technology</span>
          </h1>
          
          <p className="text-xl text-muted mb-12 max-w-2xl mx-auto">
            Explore our success stories in Digital Marketing and Web & Software Development. Discover how we've helped businesses achieve remarkable growth.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
            <Link
              to="/digital-marketing"
              className="group inline-flex items-center px-8 py-4 bg-accent text-primary font-bold rounded-lg hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 hover:scale-105"
            >
              Explore Digital Marketing
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            
            <Link
              to="/web-software"
              className="group inline-flex items-center px-8 py-4 glass rounded-lg font-bold text-light hover:bg-accent/20 transition-all duration-300 hover:scale-105"
            >
              Explore Web & Software
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="animate-bounce">
            <svg className="w-6 h-6 mx-auto text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </ScrollReveal>
      </section>

      {/* Category Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary to-secondary">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal effect="left" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">Our Expertise</h2>
            <p className="text-muted text-lg">Two categories of premium digital solutions</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Digital Marketing Card */}
            <ScrollReveal effect="right" className="group glass rounded-2xl p-8 overflow-hidden hover:shadow-2xl hover:shadow-accent/30 transition-all duration-300 hover:scale-105">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:bg-accent/10 transition-all duration-300" />
              
              <div className="relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-yellow-400 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-accent/50 transition-all duration-300">
                  <span className="text-2xl">📱</span>
                </div>

                <h3 className="text-2xl font-bold text-light mb-4">Digital Marketing</h3>
                
                <p className="text-muted mb-6 leading-relaxed">
                  Campaigns, Branding, Social Media, Ads, Reputation Management. We help you build a powerful digital presence and connect with your audience.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {['Branding', 'Social Media', 'Campaigns', 'SEO'].map((tag, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent/80">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  to="/digital-marketing"
                  className="group/btn inline-flex items-center text-accent font-bold hover:text-accent/80 transition-colors"
                >
                  View Case Studies
                  <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={20} />
                </Link>
              </div>
            </ScrollReveal>

            {/* Web & Software Card */}
            <ScrollReveal effect="zoom" className="group glass rounded-2xl p-8 overflow-hidden hover:shadow-2xl hover:shadow-accent/30 transition-all duration-300 hover:scale-105">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:bg-accent/10 transition-all duration-300" />
              
              <div className="relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-yellow-400 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-accent/50 transition-all duration-300">
                  <span className="text-2xl">💻</span>
                </div>

                <h3 className="text-2xl font-bold text-light mb-4">Web & Software</h3>
                
                <p className="text-muted mb-6 leading-relaxed">
                  Websites, Platforms, Applications, Custom Software. We build scalable, modern solutions that drive business growth and user engagement.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {['Web Design', 'Development', 'E-commerce', 'SaaS'].map((tag, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent/80">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  to="/web-software"
                  className="group/btn inline-flex items-center text-accent font-bold hover:text-accent/80 transition-colors"
                >
                  View Case Studies
                  <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={20} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center reveal reveal-rotate">
            {[
              { number: '29', label: 'Case Studies' },
              { number: '50+', label: 'Happy Clients' },
              { number: '100%', label: 'Satisfaction' },
              { number: '10+', label: 'Years Experience' }
            ].map((stat, idx) => (
              <div key={idx} className="glass rounded-xl p-6 hover:bg-accent/20 transition-all duration-300">
                <h4 className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.number}</h4>
                <p className="text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Case Studies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/50 to-primary">
        <div className="max-w-7xl mx-auto">
          <div className="reveal reveal-up mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">All Case Studies</h2>
            <p className="text-muted text-lg">Every success story is now visible directly on the website.</p>
          </div>

          {!ready && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="glass rounded-xl h-[360px] animate-pulse" />
              ))}
            </div>
          )}

          {ready && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {allCaseStudies.slice(0, visibleCount).map((caseStudy, idx) => (
                  <div key={caseStudy.id} className={`reveal ${idx % 5 === 0 ? 'reveal-up' : idx % 5 === 1 ? 'reveal-left' : idx % 5 === 2 ? 'reveal-right' : idx % 5 === 3 ? 'reveal-zoom' : 'reveal-rotate'} lazy-section`}>
                    <CaseStudyCard
                      caseStudy={caseStudy}
                      category={caseStudy.category}
                    />
                  </div>
                ))}
              </div>

              {visibleCount < allCaseStudies.length && (
                <div className="text-center mt-10 reveal reveal-up">
                  <button
                    onClick={() => setVisibleCount((count) => Math.min(count + 9, allCaseStudies.length))}
                    className="px-7 py-3 rounded-full bg-accent text-primary font-semibold hover:brightness-110 transition-all duration-300"
                  >
                    Load More Case Studies
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
