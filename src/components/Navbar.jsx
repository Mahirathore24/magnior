import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import BrandLogo from './BrandLogo';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    {
      name: 'Services',
      path: '/services',
      children: [
        { name: 'AI Development', path: '/services/ai-development' },
        { name: 'Custom Application Development', path: '/services/custom-application-development' },
        { name: 'Mobile & Hybrid App Development', path: '/services/mobile-hybrid-app-development' },
        { name: 'UI/UX & Product Design', path: '/services/ui-ux-product-design' },
        { name: 'Digital Marketing', path: '/services/digital-marketing' },
        { name: 'Cloud & Integration Services', path: '/services/cloud-integration-services' }
      ]
    },
    {
      name: 'Products',
      path: '/products',
      children: [
        { name: 'WiredStore', path: '/products/wiredstore' },
        { name: 'GemTrace', path: '/products/gemtrace' },
        { name: 'DineOps', path: '/products/dineops' }
      ]
    },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Contact Us', path: '/contact' }
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
              link.children ? (
                <div key={link.name} className="relative group">
                  <Link
                    to={link.path}
                    className={`nav-link ${linkClass} transition-colors duration-300 font-medium text-sm`}
                  >
                    {link.name}
                  </Link>
                  <div className="absolute left-0 top-full mt-3 w-64 rounded-2xl border border-slate-200 bg-white backdrop-blur-xl shadow-[0_20px_50px_rgba(15,23,42,.12)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-3 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.path}
                          className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`nav-link ${linkClass} transition-colors duration-300 font-medium text-sm`}
                >
                  {link.name}
                </Link>
              )
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle light and dark mode"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to="/contact" className="ai-talk-button">
              AI Talk
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-700 hover:text-slate-950 transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 py-4 shadow-xl">
            <div className="px-4 space-y-3">
              {navLinks.map((link) => (
                <div key={link.name} className="space-y-2">
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block text-slate-700 hover:text-slate-950 transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                  {link.children && (
                    <div className="pl-4 space-y-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.path}
                          onClick={() => setIsOpen(false)}
                          className="block text-sm text-slate-600 hover:text-slate-950 transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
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
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-4 py-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white rounded-full font-semibold hover:brightness-110 transition-all duration-300"
                >
                  AI Talk
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
