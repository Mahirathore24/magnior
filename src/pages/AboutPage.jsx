import React from 'react';
import { Link } from 'react-router-dom';
import { BsStars } from 'react-icons/bs';

function AboutPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-60" />
          <div className="absolute top-16 right-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl floating-orb" />
          <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl floating-orb delay-1" />
        </div>
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs uppercase tracking-[0.36em] text-accent/80 mb-6">
            <BsStars /> About Us
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-6">About Magnion Technology Factory</h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            Building intelligent digital solutions that help businesses grow, scale, and succeed.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div className="glass-card rounded-2xl p-8 reveal reveal-left">
            <h2 className="text-3xl font-semibold text-light mb-4">Who We Are</h2>
            <p className="text-muted leading-relaxed">
              Magnion Technology Factory is a technology-driven company specializing in AI development, custom software, digital products, and digital marketing solutions. We partner with startups, SMEs, and enterprises to transform ideas into scalable digital solutions.
            </p>
            <p className="text-muted leading-relaxed mt-4">
              Our approach combines strategy, creativity, and engineering excellence to deliver solutions that solve real business challenges and create long-term value.
            </p>
          </div>
          <div className="glass-premium rounded-2xl p-8 reveal reveal-right">
            <h3 className="text-2xl font-semibold text-light mb-4">Mission & Vision</h3>
            <div className="space-y-5 text-muted">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent/70">Our Mission</p>
                <p className="mt-2">
                  To empower businesses with innovative, reliable, and scalable digital solutions that drive measurable growth.
                </p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent/70">Our Vision</p>
                <p className="mt-2">
                  To become a trusted global technology partner delivering intelligent products and impactful digital experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto glass-card rounded-2xl p-8 reveal reveal-up">
          <h2 className="text-3xl font-semibold text-light mb-4">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted">
            {[
              'Client-focused approach',
              'Scalable and future-ready solutions',
              'Strong technical and creative expertise',
              'Transparent communication',
              'End-to-end delivery and support'
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 reveal reveal-up">
            <h2 className="text-3xl md:text-4xl font-bold text-light">We Follow the Easy Working Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              'Discovery & Understanding',
              'Strategy & Planning',
              'Execution & Optimization',
              'Launch & Growth'
            ].map((step, idx) => (
              <div key={step} className="glass-card rounded-2xl p-6 text-center reveal reveal-zoom">
                <div className="h-10 w-10 rounded-full bg-accent/20 text-accent font-bold flex items-center justify-center mx-auto mb-4">
                  {idx + 1}
                </div>
                <p className="text-light font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto text-center glass-premium rounded-3xl p-10 reveal reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Let’s Build Something Great Together</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
