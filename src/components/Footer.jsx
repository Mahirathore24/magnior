import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FiInstagram, FiLinkedin } from 'react-icons/fi';
import BrandLogo from './BrandLogo';

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 text-slate-700 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4 inline-flex rounded-full p-1 bg-slate-50 border border-slate-200 shadow-[0_0_30px_rgba(59,130,246,0.25)]">
              <BrandLogo compact />
            </div>
            <p className="text-slate-600 text-sm">Magnion Technology Factory delivers intelligent digital solutions for modern businesses.</p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://www.linkedin.com/company/magnion-technology-factory-mtf/"
                className="footer-icon"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin size={16} />
              </a>
              <a
                href="https://www.instagram.com/magniontechfactory/"
                className="footer-icon"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <FiInstagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/services" className="footer-link">Services</Link></li>
              <li><Link to="/products" className="footer-link">Products</Link></li>
              <li><Link to="/case-studies" className="footer-link">Case Studies</Link></li>
              <li><Link to="/case-studies" className="footer-link">Our Case Studies</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><Link to="/services/ai-development" className="footer-link">AI Development</Link></li>
              <li><Link to="/services/custom-application-development" className="footer-link">Custom Application Development</Link></li>
              <li><Link to="/services/mobile-hybrid-app-development" className="footer-link">Mobile & Hybrid App Development</Link></li>
              <li><Link to="/services/ui-ux-product-design" className="footer-link">UI/UX & Product Design</Link></li>
              <li><Link to="/services/digital-marketing" className="footer-link">Digital Marketing</Link></li>
              <li><Link to="/services/cloud-integration-services" className="footer-link">Cloud & Integration Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Company Information</h4>
            <div className="space-y-3 text-slate-600 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1" />
                <span>
                  06, First Floor, Andal Street,<br />
                  Sriram Nagar, Kottaiyur,<br />
                  Karaikudi, Tamil Nadu – 630106, India
                </span>
              </div>
              <div className="flex items-center space-x-2 hover:text-slate-950 transition-colors">
                <Mail size={16} />
                <span>sales@magnion.co.in</span>
              </div>
              <div className="flex items-center space-x-2 hover:text-slate-950 transition-colors">
                <Phone size={16} />
                <span>+91 78459 52209</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-slate-600 text-sm">
            <p>&copy; 2026 Magnion Technology Factory. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/case-studies" className="footer-link">Our Case Studies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
