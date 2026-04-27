import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Digital Marketing', path: '/digital-marketing' },
    { name: 'Web & Software', path: '/web-software' }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 px-4 pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden flex justify-between items-center h-16 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-xl px-4 sm:px-6 shadow-[0_12px_40px_rgba(15,23,42,.08)]">
          <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600" />
          {/* Logo */}
          <Link to="/" className="flex items-center px-1 py-1 rounded-full">
            <BrandLogo compact />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-700 hover:text-slate-950 transition-colors duration-300 font-medium text-sm"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/digital-marketing"
              className="px-5 py-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white rounded-full font-semibold hover:brightness-110 transition-all duration-300 hover:shadow-lg hover:shadow-sky-400/30"
            >
              Start Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-700 hover:text-slate-950 transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 py-4 shadow-xl">
            <div className="px-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-slate-700 hover:text-slate-950 transition-colors duration-300 font-medium"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/digital-marketing"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-4 py-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white rounded-full font-semibold hover:brightness-110 transition-all duration-300"
              >
                Start Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
