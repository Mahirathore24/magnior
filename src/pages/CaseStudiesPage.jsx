import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { BsStars } from 'react-icons/bs';
import { caseStudies } from '../data/caseStudies';
import { coverGradient, initials } from '../utils/coverArt';

const filters = [
  'All',
  'AI & Enterprise',
  'E-Commerce',
  'Branding',
  'Hospitality',
  'Healthcare',
  'Industrial',
  'Marketplace',
  'SaaS Platforms',
  'Digital Marketing'
];

function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState('');
  const navigate = useNavigate();

  const filteredStudies = useMemo(() => {
    if (activeFilter === 'All') return caseStudies;
    return caseStudies.filter((study) => study.filterCategory === activeFilter);
  }, [activeFilter]);

  const handleSelectStudy = (event) => {
    const value = event.target.value;
    setSelectedStudy(value);
    if (value) {
      navigate(`/case-study/${value}`);
    }
  };

  return (
    <motion.div
      className="pt-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-60" />
          <div className="absolute top-16 right-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl floating-orb" />
          <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl floating-orb delay-1" />
          <div className="absolute inset-0 particle-field">
            <span className="particle" style={{ top: '20%', left: '12%' }} />
            <span className="particle" style={{ top: '55%', left: '30%' }} />
            <span className="particle" style={{ top: '30%', left: '70%' }} />
            <span className="particle" style={{ top: '65%', left: '85%' }} />
            <span className="particle" style={{ top: '80%', left: '50%' }} />
          </div>
        </div>

        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs uppercase tracking-[0.36em] text-accent/80 mb-6">
            <BsStars /> Case Studies
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-6">
            Real Business Transformations Through Technology
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto mb-10">
            Explore how Magnion Technology Factory helped businesses scale, modernize, and grow through AI, software, branding, digital marketing, and digital transformation solutions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://cal.id/sakethram"
              className="ai-talk-button inline-flex items-center gap-2"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call
              <FiArrowUpRight />
            </a>
            <a
              href="/#contact"
              className="glass rounded-full px-8 py-4 font-semibold text-light hover:bg-accent/20 transition-all duration-300"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 glass-card rounded-2xl p-6 reveal reveal-up">
            <h2 className="text-2xl font-bold text-light mb-4">Select a Case Study</h2>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
              <select
                value={selectedStudy}
                onChange={handleSelectStudy}
                className="glass-card rounded-xl px-4 py-3 text-sm text-light"
              >
                <option value="">Choose a case study</option>
                {caseStudies.map((study) => (
                  <option key={study.id} value={study.id}>
                    {study.title}
                  </option>
                ))}
              </select>
              <span className="text-sm text-muted">Click to open the full case study</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {caseStudies.map((study) => (
                <Link key={study.id} to={`/case-study/${study.id}`} className="case-link">
                  {study.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {filters.map((filter) => {
              const isActive = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`case-filter ${isActive ? 'is-active' : ''}`}
                >
                  {filter}
                  {isActive && <motion.span layoutId="filter-pill" className="case-filter-pill" />}
                </button>
              );
            })}
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {filteredStudies.map((study) => (
              <div key={study.id} className="break-inside-avoid mb-6">
                <Link to={`/case-study/${study.id}`} className="block">
                  <motion.div
                    className="case-card glass-card rounded-2xl overflow-hidden premium-border"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className="relative h-48 overflow-hidden"
                      style={{ background: coverGradient(study.title) }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/40" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-semibold text-white/90 tracking-[0.2em]">
                          {initials(study.title)}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <span className="case-chip">{study.industry}</span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-light mb-2">{study.title}</h3>
                        <p className="text-muted text-sm">{study.description}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-accent font-semibold">{study.resultsHighlight}</span>
                        <FiArrowUpRight className="text-accent" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default CaseStudiesPage;
