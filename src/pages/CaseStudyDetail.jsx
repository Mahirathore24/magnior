import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Target, Lightbulb, Zap } from 'lucide-react';
import { digitalMarketingCaseStudies } from '../data/digitalMarketingCaseStudies';
import { webSoftwareCaseStudies } from '../data/webSoftwareCaseStudies';
import { coverGradient, initials } from '../utils/coverArt';

function CaseStudyDetail() {
  const { id } = useParams();
  
  // Find the case study
  const allCaseStudies = [...digitalMarketingCaseStudies, ...webSoftwareCaseStudies];
  const caseStudy = allCaseStudies.find(cs => cs.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-light mb-4">Case Study Not Found</h1>
          <Link to="/" className="text-accent hover:text-yellow-400">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <header className="sticky top-20 z-40 bg-primary/80 backdrop-blur-lg border-b border-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to={caseStudy.category === 'Digital Marketing' ? '/digital-marketing' : '/web-software'}
            className="inline-flex items-center text-accent hover:text-yellow-400 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-secondary to-primary">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto reveal reveal-up">
          <div className="mb-8 h-56 rounded-2xl overflow-hidden relative" style={{ background: coverGradient(caseStudy.title) }}>
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/20" />
            <div className="absolute -bottom-10 left-8 h-40 w-40 rounded-full bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <span className="text-7xl font-bold text-white/85 tracking-widest">{initials(caseStudy.title)}</span>
            </div>
          </div>
          <div className="inline-block mb-4 px-4 py-2 bg-accent/10 rounded-full">
            <span className="text-accent text-sm font-semibold">{caseStudy.category}</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6 leading-tight">
            {caseStudy.title}
          </h1>
          
          <p className="text-xl text-muted max-w-2xl">
            {caseStudy.subtitle}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-8">
            {caseStudy.tags && caseStudy.tags.map((tag, idx) => (
              <span key={idx} className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Background */}
          <div className="mb-16 glass rounded-xl p-8 reveal reveal-left">
            <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
              <Lightbulb size={24} className="mr-3 text-accent" />
              Background
            </h2>
            <p className="text-muted leading-relaxed text-lg">{caseStudy.background}</p>
          </div>

          {/* Problem */}
          <div className="mb-16 glass rounded-xl p-8 reveal reveal-right">
            <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
              <Target size={24} className="mr-3 text-accent" />
              Challenge
            </h2>
            <p className="text-muted leading-relaxed text-lg">{caseStudy.problem}</p>
          </div>

          {/* Insights */}
          {caseStudy.insights && (
            <div className="mb-16 glass rounded-xl p-8 reveal reveal-zoom">
              <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
                <Zap size={24} className="mr-3 text-accent" />
                Insights
              </h2>
              <p className="text-muted leading-relaxed text-lg">{caseStudy.insights}</p>
            </div>
          )}

          {/* Approach */}
          <div className="mb-16 glass rounded-xl p-8 reveal reveal-up">
            <h2 className="text-2xl font-bold text-light mb-4">Approach</h2>
            <p className="text-muted leading-relaxed text-lg">{caseStudy.approach}</p>
          </div>

          {/* Execution */}
          <div className="mb-16 glass rounded-xl p-8 reveal reveal-rotate">
            <h2 className="text-2xl font-bold text-light mb-4">Execution</h2>
            <p className="text-muted leading-relaxed text-lg">{caseStudy.execution}</p>
          </div>

          {/* Features */}
          {caseStudy.features && (
            <div className="mb-16 glass rounded-xl p-8 reveal reveal-left">
              <h2 className="text-2xl font-bold text-light mb-6">Features Implemented</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle size={20} className="text-accent mr-3 mt-1 flex-shrink-0" />
                    <span className="text-muted">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          <div className="mb-16 glass rounded-xl p-8 reveal reveal-right">
            <h2 className="text-2xl font-bold text-light mb-6">Results</h2>
            <div className="space-y-3">
              {caseStudy.results.map((result, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 mr-3 flex-shrink-0" />
                  <p className="text-muted">{result}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Business Impact */}
          <div className="glass rounded-xl p-8 bg-gradient-to-r from-accent/10 to-transparent border-l-4 border-accent reveal reveal-up">
            <h2 className="text-2xl font-bold text-light mb-4">Business Impact</h2>
            <p className="text-muted leading-relaxed text-lg">{caseStudy.businessImpact}</p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <Link
              to={caseStudy.category === 'Digital Marketing' ? '/digital-marketing' : '/web-software'}
              className="group inline-flex items-center text-accent hover:text-yellow-400 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
              View More Case Studies
            </Link>
            
            <Link
              to="/"
              className="px-6 py-3 bg-accent text-primary rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-accent/50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CaseStudyDetail;
