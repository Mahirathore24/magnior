import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import BrandLogo from './BrandLogo';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Contact Us', path: '/contact' }
  ];

  useEffect(() => {
    document.body.classList.toggle('theme-light', theme === 'light');
    document.body.classList.toggle('theme-dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const linkClass = 'text-slate-700 hover:text-slate-950';

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };


  return (
    <nav className="fixed top-0 w-full z-50 px-4 pt-4 relative">
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600" />
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden flex justify-between items-center h-16 rounded-2xl border px-4 sm:px-6 transition-all duration-300 border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,.08)]">
          <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600" />
          <Link to="/" className="flex items-center px-1 py-1 rounded-full">
            <BrandLogo compact />
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${linkClass} transition-colors duration-300 font-medium text-sm`}
              >
                {link.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle light and dark mode"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="https://cal.id/sakethram"
              className="ai-talk-button"
              target="_blank"
              rel="noreferrer"
            >
              Book a Call
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-700 hover:text-slate-950 transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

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
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="theme-toggle"
                  aria-label="Toggle light and dark mode"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <a
                  href="https://cal.id/sakethram"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-4 py-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white rounded-full font-semibold hover:brightness-110 transition-all duration-300"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
