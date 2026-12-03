import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { AnimatePresence } from 'motion/react';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Cursor } from './components/Cursor';
import { Page } from './components/Page';
import Home from './pages/Home';

// Route-level code splitting: the home page loads first, the rest on demand.
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function useAnalytics() {
  const location = useLocation();
  useEffect(() => {
    // Let useMeta update the title first.
    const t = setTimeout(() => {
      window.gtag?.('event', 'page_view', {
        page_path: `${import.meta.env.BASE_URL.replace(/\/$/, '')}${location.pathname}`,
        page_title: document.title,
        page_location: window.location.href,
      });
    }, 0);
    return () => clearTimeout(t);
  }, [location.pathname]);
}

export default function App() {
  const location = useLocation();
  useAnalytics();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <AnimatePresence mode="wait">
        <Suspense key={location.pathname} fallback={<div style={{ minHeight: '100svh' }} />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/work/:slug" element={<Page><CaseStudy /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
      <Cursor />
    </>
  );
}
