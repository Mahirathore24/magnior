import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BrandLogo from './components/BrandLogo';
const HomePage = React.lazy(() => import('./pages/HomePage'));
const DigitalMarketingPage = React.lazy(() => import('./pages/DigitalMarketingPage'));
const WebSoftwarePage = React.lazy(() => import('./pages/WebSoftwarePage'));
const CaseStudyDetail = React.lazy(() => import('./pages/CaseStudyDetail'));
import './index.css';

function App() {
  useEffect(() => {
    const observed = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    const observeRevealNodes = () => {
      const nodes = document.querySelectorAll('.reveal:not(.revealed)');
      nodes.forEach((node) => {
        if (!observed.has(node)) {
          observed.add(node);
          observer.observe(node);
        }
      });
    };

    observeRevealNodes();

    const mutationObserver = new MutationObserver(() => {
      observeRevealNodes();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    const onScroll = () => observeRevealNodes();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <Router>
      <div className="bg-primary min-h-screen flex flex-col">
        <div className="site-glow" />
        <Navbar />
        <main className="flex-grow">
          <React.Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="flex flex-col items-center gap-6 text-center">
                  <div className="rounded-full bg-[#02040a]/70 p-4 shadow-[0_0_40px_rgba(74,162,255,0.22)] border border-cyan-300/15">
                    <BrandLogo compact />
                  </div>
                  <div>
                    <p className="text-light font-semibold tracking-[0.24em] uppercase">Loading MAGNION</p>
                    <p className="text-muted text-sm mt-2">Premium digital solutions are being prepared</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
                    <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse [animation-delay:120ms]" />
                    <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse [animation-delay:240ms]" />
                  </div>
                </div>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
              <Route path="/web-software" element={<WebSoftwarePage />} />
              <Route path="/case-study/:id" element={<CaseStudyDetail />} />
            </Routes>
          </React.Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
