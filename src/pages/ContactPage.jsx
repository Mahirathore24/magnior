import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { BsStars } from 'react-icons/bs';

function ContactPage() {
  return (
    <div className="pt-20">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-overlay opacity-60" />
          <div className="absolute top-16 right-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl floating-orb" />
        </div>
        <div className="max-w-5xl mx-auto text-center reveal reveal-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs uppercase tracking-[0.36em] text-accent/80 mb-6">
            <BsStars /> Contact Us
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-light mb-6">Contact Us</h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            Let’s discuss how we can help your business grow.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10">
          <div className="glass-card rounded-2xl p-8 reveal reveal-left">
            <h2 className="text-2xl font-semibold text-light mb-6">Contact Information</h2>
            <div className="space-y-4 text-muted">
              <div className="flex items-start gap-3">
                <MapPin className="text-accent" size={20} />
                <div>
                  <p className="text-light font-semibold">Magnion Technology Factory</p>
                  <p>06, First Floor, Andal Street,</p>
                  <p>Sriram Nagar, Kottaiyur,</p>
                  <p>Karaikudi, Tamil Nadu – 630106, India</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-accent" size={18} />
                <span>sales@magnion.co.in</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-accent" size={18} />
                <span>+91 78459 52209</span>
              </div>
            </div>
          </div>
          <div className="glass-premium rounded-2xl p-8 reveal reveal-right">
            <h2 className="text-2xl font-semibold text-light mb-6">Book a Call</h2>
            <form className="space-y-4">
              <input className="glass-card rounded-xl px-4 py-3 text-sm text-light w-full" placeholder="Name" />
              <input className="glass-card rounded-xl px-4 py-3 text-sm text-light w-full" placeholder="Email" />
              <input className="glass-card rounded-xl px-4 py-3 text-sm text-light w-full" placeholder="Phone" />
              <textarea className="glass-card rounded-xl px-4 py-3 text-sm text-light w-full h-28" placeholder="Message" />
              <a
                href="https://cal.id/sakethram"
                className="primary-cta w-full inline-flex items-center justify-center"
                target="_blank"
                rel="noreferrer"
              >
                Book a Call
              </a>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
