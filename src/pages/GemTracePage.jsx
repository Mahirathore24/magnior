import React from 'react';
import { Link } from 'react-router-dom';

function GemTracePage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10 grid-overlay opacity-60" />
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-4">GemTrace</h1>
          <p className="text-lg md:text-xl text-muted">
            Secure QR-based digital certificate platform for gemstone verification.
          </p>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center mt-6">Learn More</Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-light mb-3">Digital Verification for Gemstone Test Reports</h2>
            <p className="text-muted">
              GemTrace is a digital certificate platform designed to help gemstone laboratories, jewelers, and customers verify gemstone test results quickly and securely. Using a QR-based verification system, users can instantly access authentic certification data without the need for physical documents.
            </p>
            <p className="text-muted mt-4">
              The platform improves transparency and trust by ensuring that gemstone certificates can be easily validated and securely stored in a digital format.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-light mb-3">Key Features</h3>
            <ul className="space-y-3 text-muted">
              {[
                'QR-Based Certificate Verification – Instantly access gemstone test reports through a secure QR code.',
                'Digital Certificate Storage – Store gemstone reports securely in a digital format.',
                'Easy Access Anytime – View certification details from any device with internet access.',
                'Tamper-Resistant System – Ensures authenticity and prevents document manipulation.'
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
                'Improve trust and transparency in gemstone certification',
                'Provide customers with instant report verification',
                'Reduce dependency on physical certificates',
                'Ensure secure and reliable data management'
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
                'Gemstone laboratories',
                'Jewelry retailers',
                'Certification authorities',
                'Gemstone traders'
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
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">Make Gemstone Certification Digital and Secure</h2>
          <Link to="/contact" className="primary-cta inline-flex items-center justify-center">Request More Information</Link>
        </div>
      </section>
    </div>
  );
}

export default GemTracePage;
