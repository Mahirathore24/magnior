import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { coverGradient, initials } from '../utils/coverArt';

function CaseStudyCard({ caseStudy, category }) {
  return (
    <Link to={`/case-study/${caseStudy.id}`}>
      <div className="group glass rounded-xl overflow-hidden h-full flex flex-col hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300 hover:scale-105">
        {/* Image placeholder with gradient */}
        <div className="relative h-48 overflow-hidden" style={{ background: coverGradient(caseStudy.title) }}>
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/20" />
          <div className="absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2 font-bold text-white/90 tracking-wider group-hover:scale-110 transition-transform">
                {initials(caseStudy.title)}
              </div>
              <p className="text-white/70 text-xs font-semibold tracking-widest uppercase">
                {category}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow p-6 flex flex-col">
          <h3 className="text-lg font-bold text-light mb-2 group-hover:text-accent transition-colors line-clamp-2">
            {caseStudy.title}
          </h3>
          
          <p className="text-muted text-sm mb-4 line-clamp-2 flex-grow">
            {caseStudy.subtitle || caseStudy.background}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {caseStudy.tags && caseStudy.tags.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent/80">
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-accent/10 group-hover:border-accent/30 transition-colors">
            <span className="text-xs text-accent font-semibold">View Details</span>
            <ArrowRight size={16} className="text-accent group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default memo(CaseStudyCard);
