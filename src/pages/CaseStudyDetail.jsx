import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { caseStudies } from '../data/caseStudies';
import { coverGradient, initials } from '../utils/coverArt';

function CaseStudyDetail() {
  const { id } = useParams();
  const currentIndex = caseStudies.findIndex((study) => study.id === id);
  const caseStudy = currentIndex >= 0 ? caseStudies[currentIndex] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-light mb-4">Case Study Not Found</h1>
          <Link to="/case-studies" className="text-accent hover:text-yellow-400">
            Return to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const prevStudy = caseStudies[(currentIndex - 1 + caseStudies.length) % caseStudies.length];
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  const kpis = caseStudy.kpis || [
    { label: 'Engagement', value: '+120%' },
    { label: 'Conversion', value: '+45%' },
    { label: 'Retention', value: '+30%' }
  ];

  const gallery = caseStudy.gallery || ['Solution preview', 'Dashboard insight', 'Customer journey'];
  const features = caseStudy.features || ['Custom workflow', 'Performance UX', 'Automation layer'];
  const results = caseStudy.results || ['Improved adoption', 'Higher engagement', 'Better operational efficiency'];
  const technologies = caseStudy.technologies || ['React', 'Tailwind CSS', 'Analytics'];

  return (
    <motion.div
      className="pt-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="sticky top-20 z-40 bg-primary/80 backdrop-blur-lg border-b border-accent/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/case-studies" className="inline-flex items-center text-accent hover:text-yellow-400 transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Back to Case Studies
          </Link>
          <span className="text-sm text-muted">{caseStudy.industry}</span>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-secondary to-primary">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-40" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto reveal reveal-up">
          <div className="mb-8 h-64 md:h-80 rounded-3xl overflow-hidden relative" style={{ background: coverGradient(caseStudy.title) }}>
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/20" />
            <div className="absolute -bottom-10 left-8 h-40 w-40 rounded-full bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <span className="text-7xl font-bold text-white/85 tracking-widest">{initials(caseStudy.title)}</span>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-accent/10 rounded-full">
            <span className="text-accent text-sm font-semibold">{caseStudy.filterCategory}</span>
            <span className="text-muted text-xs">• {caseStudy.industry}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-6 leading-tight">{caseStudy.title}</h1>
          <p className="text-xl text-muted max-w-3xl">{caseStudy.description}</p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="glass-card rounded-2xl p-6 text-center">
                <p className="text-2xl font-semibold text-accent">{kpi.value}</p>
                <p className="text-muted text-sm mt-2">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12">
          <div className="space-y-10">
            <div className="glass-card rounded-2xl p-6 reveal reveal-left">
              <h2 className="text-2xl font-semibold text-light mb-3">Company Overview</h2>
              <p className="text-muted leading-relaxed">{caseStudy.overview}</p>
            </div>
            <div className="glass-card rounded-2xl p-6 reveal reveal-right">
              <h2 className="text-2xl font-semibold text-light mb-3">Challenge</h2>
              <p className="text-muted leading-relaxed">{caseStudy.challenge}</p>
            </div>
            <div className="glass-card rounded-2xl p-6 reveal reveal-zoom">
              <h2 className="text-2xl font-semibold text-light mb-3">Research & Insights</h2>
              <p className="text-muted leading-relaxed">{caseStudy.insights}</p>
            </div>
          </div>

          <div className="space-y-10">
            <div className="glass-card rounded-2xl p-6 reveal reveal-up">
              <h2 className="text-2xl font-semibold text-light mb-3">Strategy</h2>
              <p className="text-muted leading-relaxed">{caseStudy.strategy}</p>
            </div>
            <div className="glass-card rounded-2xl p-6 reveal reveal-rotate">
              <h2 className="text-2xl font-semibold text-light mb-3">Execution</h2>
              <p className="text-muted leading-relaxed">{caseStudy.execution}</p>
            </div>
            <div className="glass-card rounded-2xl p-6 reveal reveal-left">
              <h2 className="text-2xl font-semibold text-light mb-4">Features</h2>
              <ul className="space-y-3 text-muted">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10">
          <div className="glass-card rounded-2xl p-8 reveal reveal-right">
            <h2 className="text-2xl font-semibold text-light mb-5">Results</h2>
            <div className="space-y-3 text-muted">
              {results.map((result) => (
                <div key={result} className="flex items-start gap-3">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <p>{result}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-premium rounded-2xl p-8 reveal reveal-up">
            <h2 className="text-2xl font-semibold text-light mb-4">Business Impact</h2>
            <p className="text-muted leading-relaxed">{caseStudy.impact}</p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10">
          <div className="glass-card rounded-2xl p-8 reveal reveal-left">
            <h2 className="text-2xl font-semibold text-light mb-4">Technologies Used</h2>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span key={tech} className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card rounded-2xl p-8 reveal reveal-right">
            <h2 className="text-2xl font-semibold text-light mb-4">Gallery / Preview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {gallery.map((item) => (
                <div key={item} className="h-28 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 via-transparent to-blue-600/30" />
                  <div className="absolute inset-0 flex items-center justify-center text-xs text-light/80">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-6">Ready to build your next success story?</h2>
          <p className="text-muted mb-8">Start a premium AI conversation with our strategy team.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://cal.id/sakethram"
              className="ai-talk-button inline-flex items-center gap-2"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call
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

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to={`/case-study/${prevStudy.id}`} className="case-link">
            Previous Project: {prevStudy.title}
          </Link>
          <Link to="/case-studies" className="case-link">
            Back to Case Studies
          </Link>
          <Link to={`/case-study/${nextStudy.id}`} className="case-link">
            Next Project: {nextStudy.title}
          </Link>
        </div>
      </section>
    </motion.div>
  );
}

export default CaseStudyDetail;
