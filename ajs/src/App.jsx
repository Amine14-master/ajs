import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PopupModal from './components/PopupModal';
import FloatingSocialBar from './components/FloatingSocialBar';
import { Analytics } from '@vercel/analytics/react';
import { initMetaPixel, trackPageView, trackMetaEvent } from './utils/metaPixel';
import { trackRegistrationEvent } from './utils/registrationAnalytics';

import Home from './pages/Home';

// Lazy loading pages for performance optimization
const RegisterVisitor = lazy(() => import('./pages/RegisterVisitor'));
const RegisterExhibitor = lazy(() => import('./pages/RegisterExhibitor'));
const ExposantsPage = lazy(() => import('./pages/ExposantsPage'));
const SponsorsPage = lazy(() => import('./pages/SponsorsPage'));
const AgendaPage = lazy(() => import('./pages/AgendaPage'));
const ArchivePage = lazy(() => import('./pages/ArchivePage'));
const BecomeSpeaker = lazy(() => import('./pages/BecomeSpeaker'));

function SourceTracker() {
  const location = useLocation();
  
  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const source = params.get('source') || params.get('utm_source');
    if (source) {
      sessionStorage.setItem('ajs_source', source.toLowerCase());
    }
  }, [location]);
}

function MetaPixelTracker() {
  const location = useLocation();

  // Initialize Meta Pixel only once on application mount
  React.useEffect(() => {
    initMetaPixel();
  }, []);

  // Track PageView & high-intent ViewContent on React Router navigation
  React.useEffect(() => {
    trackPageView(window.location.href);

    const path = location.pathname;
    if (path === '/') trackRegistrationEvent('homepage_view', {}, { once: true });
    if (path === '/register/visitor') trackRegistrationEvent('visitor_registration_page_view', {}, { once: true });
    if (path === '/exposants') {
      trackMetaEvent('ViewContent', {
        content_name: 'Exposants & Entreprises',
        content_category: 'Exhibitors'
      });
    } else if (path === '/sponsors') {
      trackMetaEvent('ViewContent', {
        content_name: 'Sponsors Officiels',
        content_category: 'Sponsors'
      });
    } else if (path === '/agenda') {
      trackMetaEvent('ViewContent', {
        content_name: 'Programme & Agenda des Conférences',
        content_category: 'Agenda'
      });
    } else if (path === '/archive') {
      trackMetaEvent('ViewContent', {
        content_name: 'Archives & Galerie 3D Sétif',
        content_category: 'Archive'
      });
    } else if (path === '/register/visitor') {
      trackMetaEvent('ViewContent', {
        content_name: 'Page Inscription Visiteur',
        content_category: 'Registration'
      });
    } else if (path === '/register/exhibitor') {
      trackMetaEvent('ViewContent', {
        content_name: 'Page Inscription Exposant & Sponsor',
        content_category: 'Registration'
      });
    } else if (path === '/become-speaker') {
      trackMetaEvent('ViewContent', {
        content_name: 'Page Candidature Speaker',
        content_category: 'Speaker'
      });
    }
  }, [location.pathname, location.search]);

  return null;
}

function GlobalInteractivity() {
  React.useEffect(() => {
    let audioCtx = null;
    
    const playClickSound = () => {
      try {
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.04);

        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + 0.04);
      } catch (err) {
        // Ignore errors
      }
    };

    const handleClick = (e) => {
      const isInteractive = e.target.closest('button, a, [role="button"], input[type="submit"]');
      const registrationCta = e.target.closest('a[href="/register/visitor"]');
      if (registrationCta) trackRegistrationEvent('registration_cta_click', { registrationStage: 'cta' });
      if (isInteractive) {
        playClickSound();
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}

// Simple fallback loader for Suspense
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-12 h-12 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <Router>
      <SourceTracker />
      <MetaPixelTracker />
      <GlobalInteractivity />
      <div className="min-h-screen bg-bg-main text-text-main flex flex-col font-sans selection:bg-primary-500/30 overflow-x-hidden w-full relative">
        <Navbar />
        <PopupModal />
        <FloatingSocialBar />
        <main className="flex-1 min-h-[100vh]">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register/visitor" element={<RegisterVisitor />} />
              <Route path="/register/exhibitor" element={<RegisterExhibitor />} />
              <Route path="/exposants" element={<ExposantsPage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
              <Route path="/agenda" element={<AgendaPage />} />
              <Route path="/archive" element={<ArchivePage />} />
              <Route path="/become-speaker" element={<BecomeSpeaker />} />
              {/* Catch-all: redirect unknown routes to home (suppresses React Router warnings for static files like PDFs) */}
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Analytics />
      </div>
    </Router>
  );
}

export default App;

