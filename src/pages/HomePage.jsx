import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCloud, FiCpu, FiLayers, FiPenTool, FiSmartphone, FiTrendingUp } from 'react-icons/fi';
import { BsStars } from 'react-icons/bs';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CaseStudyCard from '../components/CaseStudyCard';
import ScrollReveal from '../components/ScrollReveal';
import { homeCaseStudiesPreview } from '../data/homeCaseStudiesPreview';

function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const services = [
    {
      title: 'AI Development',
      desc: 'Intelligent solutions using AI agents, large language models, computer vision, and automation to drive smarter business outcomes.',
      icon: FiCpu
    },
    {
      title: 'Custom Application Development',
      desc: 'Scalable web applications, PWAs, enterprise systems, and tailored software built for performance and growth.',
      icon: FiLayers
    },
    {
      title: 'Mobile & Hybrid App Development',
      desc: 'High-performance mobile and hybrid applications delivering seamless user experiences across platforms.',
      icon: FiSmartphone
    },
    {
      title: 'UI/UX & Product Design',
      desc: 'User-centered design solutions that enhance usability, engagement, and overall product success.',
      icon: FiPenTool
    },
    {
      title: 'Digital Marketing',
      desc: 'Brand identity, awareness, performance marketing, and paid campaigns that increase visibility and conversions.',
      icon: FiTrendingUp
    },
    {
      title: 'Cloud & Integration Services',
      desc: 'Cloud deployment, API integrations, and system connectivity solutions for scalable and secure operations.',
      icon: FiCloud
    }
  ];

  const products = [
    {
      name: 'WiredStore',
      desc: 'Ready-to-launch single-vendor e-commerce platform for businesses that want to sell online quickly and efficiently.',
      path: '/products/wiredstore'
    },
    {
      name: 'GemTrace',
      desc: 'Secure QR-based digital certificate platform for gemstone verification.',
      path: '/products/gemtrace'
    },
    {
      name: 'DineOps',
      desc: 'All-in-one restaurant management system with POS billing and real-time table control.',
      path: '/products/dineops'
    }
  ];

  const counters = [
    { value: 10, suffix: '+', label: 'Years of Industry Experience' },
    { value: 120, suffix: '+', label: 'Successful Projects Delivered' },
    { value: 95, suffix: '%', label: 'Satisfied Clients' },
    { value: 40, suffix: '+', label: 'Skilled Technology Experts' }
  ];

  const processSteps = [
    {
      title: 'Discovery & Understanding',
      desc: 'We understand your business goals, audience, challenges, and expectations to determine the most effective approach.'
    },
    {
      title: 'Strategy & Planning',
      desc: 'We create a clear strategy and roadmap aligned with your business objectives.'
    },
    {
      title: 'Execution & Optimization',
      desc: 'Our team executes the plan with precision, continuously optimizing for quality, performance, and impact.'
    },
    {
      title: 'Launch & Growth',
      desc: 'We launch, monitor results, and support ongoing improvements for long-term success.'
    }
  ];

  const testimonials = [
    {
      name: 'Client',
      role: 'Hospitality & Vacation Membership Industry',
      quote: 'The team delivered a professional website that perfectly aligned with our business objectives. Their attention to detail, timely execution, and understanding of our requirements helped create a strong online presence for our brand.'
    },
    {
      name: 'Client',
      role: 'Industrial Consultancy & Training Industry',
      quote: 'Working with the team was a seamless experience from start to finish. They understood our industry, provided valuable suggestions, and delivered a website that reflects our expertise while supporting our business goals.'
    },
    {
      name: 'Client',
      role: 'Professional Services Industry',
      quote: 'We are pleased with the quality and professionalism demonstrated throughout the project. The website was designed with clarity, functionality, and user experience in mind.'
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const counterNodes = gsap.utils.toArray('[data-count]');

    counterNodes.forEach((counter) => {
      const endValue = Number(counter.getAttribute('data-count'));
      gsap.fromTo(
        counter,
        { innerText: 0 },
        {
          innerText: endValue,
          duration: 1.6,
          ease: 'power1.out',
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 80%'
          }
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return undefined;
    const interval = setInterval(() => {
      setActiveTestimonial((value) => (value + 1) % testimonials.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="pt-20">
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-50" />
          <div className="absolute top-10 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl floating-orb" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl floating-orb delay-1" />
          <div className="absolute inset-0 particle-field">
            <span className="particle" style={{ top: '80%', left: '10%' }} />
            <span className="particle" style={{ top: '30%', left: '30%' }} />
            <span className="particle" style={{ top: '70%', left: '70%' }} />
            <span className="particle" style={{ top: '40%', left: '90%' }} />
            <span className="particle" style={{ top: '15%', left: '55%' }} />
          </div>
        </div>

        <ScrollReveal effect="up" className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs uppercase tracking-[0.36em] text-accent/80 mb-6">
            <BsStars /> Magnion Technology Factory
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-light mb-6 leading-tight">
            Building Intelligent Digital Solutions for Business Growth
          </h1>
          <p className="text-xl text-muted mb-12 max-w-3xl mx-auto">
            Magnion Technology Factory delivers AI-powered solutions, custom software, and digital marketing services that help businesses innovate, scale, and succeed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://cal.id/sakethram"
              className="ai-talk-button inline-flex items-center gap-2"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call
            </a>
            <Link
              to="/case-studies"
              className="glass rounded-full px-8 py-4 font-semibold text-light hover:bg-accent/20 transition-all duration-300"
            >
              Our Case Studies
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 reveal reveal-up">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">Our Core Services</h2>
            <p className="text-muted text-lg">End-to-end technology and marketing solutions tailored to your business needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  className="glass-card rounded-2xl p-6 premium-border hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300"
                  whileHover={{ y: -8 }}
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 flex items-center justify-center text-white mb-4 icon-glow">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-semibold text-light mb-2">{service.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center mt-10 reveal reveal-up">
            <Link to="/services" className="primary-cta inline-flex items-center justify-center">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div className="reveal reveal-left">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-6">About Magnion Technology Factory</h2>
            <p className="text-muted text-lg mb-6">
              Magnion Technology Factory is a technology-driven company focused on building innovative digital solutions for startups and enterprises. We combine strategy, design, engineering, and marketing expertise to solve real business challenges and deliver measurable results.
            </p>
            <Link to="/about" className="primary-cta inline-flex items-center justify-center">
              Know More About Us
            </Link>
          </div>
          <div className="relative reveal reveal-right">
            <div className="absolute -top-6 -left-6 h-24 w-24 rounded-2xl bg-accent/20 blur-xl" />
            <div className="grid grid-cols-2 gap-4">
              {['Strategy', 'Design', 'Engineering', 'Marketing'].map((label) => (
                <div key={label} className="glass-premium rounded-2xl p-6 h-32 flex flex-col justify-between">
                  <p className="text-sm text-muted">{label}</p>
                  <p className="text-lg font-semibold text-light">Integrated expertise</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal reveal-up">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">Why Choose Us</h2>
            <p className="text-muted text-lg">Experience, delivery discipline, and measurable impact.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center reveal reveal-rotate">
            {counters.map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-6 hover:bg-accent/10 transition-all duration-300">
                <h4 className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  <span data-count={stat.value}>0</span>
                  <span className="text-sm text-accent/80 ml-1">{stat.suffix}</span>
                </h4>
                <p className="text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal reveal-up">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">We Follow the Easy Working Steps</h2>
            <p className="text-muted text-lg">Our proven and flexible process ensures clarity, collaboration, and consistent results across technology, design, and marketing projects.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="glass-card rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
                <div className="h-12 w-12 rounded-full bg-accent/20 text-accent font-bold flex items-center justify-center mx-auto mb-4">
                  {idx + 1}
                </div>
                <h4 className="text-lg font-semibold text-light">{step.title}</h4>
                <p className="text-muted text-xs mt-3">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 reveal reveal-up">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">Our Products</h2>
            <p className="text-muted text-lg">Innovative products designed to improve efficiency, engagement, and business performance.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <motion.div
                key={product.name}
                className="glass-premium rounded-2xl p-6 premium-border"
                whileHover={{ y: -10 }}
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent to-blue-600 text-white flex items-center justify-center mb-4">
                  <BsStars />
                </div>
                <h3 className="text-xl font-semibold text-light mb-3">{product.name}</h3>
                <p className="text-muted text-sm mb-6">{product.desc}</p>
                <Link to={product.path} className="case-link">
                  Learn More
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10 reveal reveal-up">
            <Link to="/products" className="primary-cta inline-flex items-center justify-center">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      <section id="case-studies" className="py-20 px-4 sm:px-6 lg:px-8 case-studies-section">
        <div className="max-w-7xl mx-auto">
          <div className="reveal reveal-up mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">Case Studies</h2>
            <p className="text-muted text-lg">Real-world success stories showcasing how we help businesses overcome challenges and achieve results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeCaseStudiesPreview.slice(0, 3).map((caseStudy, idx) => (
              <div key={caseStudy.id} className={`reveal ${idx % 3 === 0 ? 'reveal-up' : idx % 3 === 1 ? 'reveal-left' : 'reveal-right'}`}>
                <CaseStudyCard caseStudy={caseStudy} category={caseStudy.category} />
              </div>
            ))}
          </div>
          <div className="text-center mt-10 reveal reveal-up">
            <Link to="/case-studies" className="primary-cta inline-flex items-center justify-center">
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal reveal-up">
            <h2 className="text-4xl md:text-5xl font-bold text-light mb-4">What Our Clients Say</h2>
          </div>
          <div className="glass-premium rounded-2xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-light text-xl md:text-2xl leading-relaxed">“{testimonials[activeTestimonial].quote}”</p>
                <div className="mt-6">
                  <p className="text-accent font-semibold">{testimonials[activeTestimonial].name}</p>
                  <p className="text-muted text-sm">{testimonials[activeTestimonial].role}</p>
                </div>
              </div>
              {testimonials.length > 1 && (
                <div className="flex gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`h-2.5 w-2.5 rounded-full ${idx === activeTestimonial ? 'bg-accent' : 'bg-accent/30'}`}
                      aria-label="Select testimonial"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-5xl mx-auto text-center glass-premium rounded-3xl p-10 reveal reveal-up">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Ready to Transform Your Business with Technology?</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
