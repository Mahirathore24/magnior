import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BrandLogo from './components/BrandLogo';
import ScrollToTopButton from './components/ScrollToTopButton';
const HomePage = React.lazy(() => import('./pages/HomePage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage'));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const ProductsPage = React.lazy(() => import('./pages/ProductsPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const AIDevelopmentPage = React.lazy(() => import('./pages/AIDevelopmentPage'));
const CustomApplicationDevelopmentPage = React.lazy(() => import('./pages/CustomApplicationDevelopmentPage'));
const MobileHybridDevelopmentPage = React.lazy(() => import('./pages/MobileHybridDevelopmentPage'));
const UIUXDesignPage = React.lazy(() => import('./pages/UIUXDesignPage'));
const DigitalMarketingServicePage = React.lazy(() => import('./pages/DigitalMarketingServicePage'));
const CloudIntegrationPage = React.lazy(() => import('./pages/CloudIntegrationPage'));
const WiredStorePage = React.lazy(() => import('./pages/WiredStorePage'));
const GemTracePage = React.lazy(() => import('./pages/GemTracePage'));
const DineOpsPage = React.lazy(() => import('./pages/DineOpsPage'));
const DigitalMarketingPage = React.lazy(() => import('./pages/DigitalMarketingPage'));
const WebSoftwarePage = React.lazy(() => import('./pages/WebSoftwarePage'));
const CaseStudyDetail = React.lazy(() => import('./pages/CaseStudyDetail'));
const CaseStudiesPage = React.lazy(() => import('./pages/CaseStudiesPage'));
import './index.css';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      duration: 1.1
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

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
      lenis.destroy();
      cancelAnimationFrame(rafId);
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
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/ai-development" element={<AIDevelopmentPage />} />
              <Route path="/services/custom-application-development" element={<CustomApplicationDevelopmentPage />} />
              <Route path="/services/mobile-hybrid-app-development" element={<MobileHybridDevelopmentPage />} />
              <Route path="/services/ui-ux-product-design" element={<UIUXDesignPage />} />
              <Route path="/services/digital-marketing" element={<DigitalMarketingServicePage />} />
              <Route path="/services/cloud-integration-services" element={<CloudIntegrationPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/wiredstore" element={<WiredStorePage />} />
              <Route path="/products/gemtrace" element={<GemTracePage />} />
              <Route path="/products/dineops" element={<DineOpsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
              <Route path="/web-software" element={<WebSoftwarePage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-study/:id" element={<CaseStudyDetail />} />
            </Routes>
          </React.Suspense>
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

export default App;
