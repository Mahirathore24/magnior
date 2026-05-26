import React from 'react';
import { Link } from 'react-router-dom';
import { BsStars } from 'react-icons/bs';

const services = [
  {
    name: 'AI Development',
    description: 'Intelligent solutions using AI agents, large language models, computer vision, and automation to drive smarter business outcomes.',
    path: '/services/ai-development'
  },
  {
    name: 'Custom Application Development',
    description: 'Scalable web applications, PWAs, enterprise systems, and tailored software built for performance and growth.',
    path: '/services/custom-application-development'
  },
  {
    name: 'Mobile & Hybrid App Development',
    description: 'High-performance mobile and hybrid applications delivering seamless user experiences across platforms.',
    path: '/services/mobile-hybrid-app-development'
  },
  {
    name: 'UI/UX & Product Design',
    description: 'User-centered design solutions that enhance usability, engagement, and overall product success.',
    path: '/services/ui-ux-product-design'
  },
  {
    name: 'Digital Marketing',
    description: 'Brand identity, awareness, performance marketing, and paid campaigns that increase visibility and conversions.',
    path: '/services/digital-marketing'
  },
  {
    name: 'Cloud & Integration Services',
    description: 'Cloud deployment, API integrations, and system connectivity solutions for scalable and secure operations.',
    path: '/services/cloud-integration-services'
  }
];

function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-60" />
          <div className="absolute top-16 right-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl floating-orb" />
        </div>
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs uppercase tracking-[0.36em] text-accent/80 mb-6">
            <BsStars /> Services
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-6">Our Core Services</h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            End-to-end technology and marketing solutions tailored to your business needs.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.name} className="glass-card rounded-2xl p-6 premium-border hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300">
              <h3 className="text-xl font-semibold text-light mb-3">{service.name}</h3>
              <p className="text-muted text-sm mb-6">{service.description}</p>
              <Link to={service.path} className="case-link">
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
