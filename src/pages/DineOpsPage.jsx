import React from 'react';
import { Link } from 'react-router-dom';

function DineOpsPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10 grid-overlay opacity-60" />
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">DineOps</h1>
          <p className="text-lg md:text-xl text-muted">
            All-in-one restaurant management system with POS billing and real-time table control.
          </p>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center mt-6">Book a Demo</Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-light mb-3">Smart Restaurant Management Made Simple</h2>
            <p className="text-muted">
              DineOps is a comprehensive restaurant management platform designed to streamline daily operations for restaurants, cafes, and food service businesses. The system combines POS billing, order tracking, and table management into a single interface, enabling restaurant staff to manage operations efficiently.
            </p>
            <p className="text-muted mt-4">
              With real-time updates and easy reporting tools, DineOps helps restaurant owners improve service speed, track sales performance, and maintain smooth operational workflows.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Key Features</h3>
            <ul className="space-y-3 text-muted">
              {[
                'POS Billing System – Fast and accurate billing for dine-in, takeaway, and delivery orders.',
                'Real-Time Table Management – Monitor table availability and manage seating efficiently.',
                'Order Tracking – Track orders from placement to kitchen processing and service.',
                'Sales Reports & Analytics – Gain insights into daily sales, popular items, and operational performance.'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Business Benefits</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Improve service speed and order accuracy',
                'Simplify restaurant workflow management',
                'Gain better insights through sales reports',
                'Enhance customer experience with efficient operations'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Ideal For</h3>
            <ul className="space-y-3 text-muted">
              {[
                'Restaurants',
                'Cafes and coffee shops',
                'Quick-service restaurants',
                'Multi-table dining establishments'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto text-center glass-premium rounded-3xl p-10">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Streamline Your Restaurant Operations</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">Book a Demo</Link>
        </div>
      </section>
    </div>
  );
}

export default DineOpsPage;
