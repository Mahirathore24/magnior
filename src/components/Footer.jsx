import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 text-slate-700 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="mb-4 inline-flex rounded-full p-1 bg-slate-50 border border-slate-200">
              <BrandLogo compact />
            </div>
            <p className="text-slate-600 text-sm">Premium digital solutions for modern businesses.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="/" className="hover:text-slate-950 transition-colors">Home</a></li>
              <li><a href="/digital-marketing" className="hover:text-slate-950 transition-colors">Digital Marketing</a></li>
              <li><a href="/web-software" className="hover:text-slate-950 transition-colors">Web & Software</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="#" className="hover:text-slate-950 transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-slate-950 transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-slate-950 transition-colors">Branding</a></li>
              <li><a href="#" className="hover:text-slate-950 transition-colors">Strategy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-3 text-slate-600 text-sm">
              <div className="flex items-center space-x-2 hover:text-slate-950 transition-colors">
                <Mail size={16} />
                <span>contact@agency.com</span>
              </div>
              <div className="flex items-center space-x-2 hover:text-slate-950 transition-colors">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 hover:text-slate-950 transition-colors">
                <MapPin size={16} />
                <span>Chennai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-slate-600 text-sm">
            <p>&copy; 2024 Agency Portfolio. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-950 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-950 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-950 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
