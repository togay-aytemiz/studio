import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import TechStack from './components/TechStack';
import RouteMeta from './components/RouteMeta';
import Expertise from './components/Expertise';
import WhyAgens from './components/WhyAgens';
import Process from './components/Process';
import Work from './components/Work';
import FounderMessage from './components/FounderMessage';
import Team from './components/Team';
import Contact from './components/Contact';
import MobileSectionNav from './components/MobileSectionNav';
import { sectors } from './shared/sectors.mjs';
import SectorPage, { SectorLinks } from './pages/SectorPage';
import ServicePage from './pages/ServicePage';
import { services } from './shared/services.mjs';
import { getDemoSlugFromHost } from './demos/host';

import { toolPaths } from './shared/toolIndex.mjs';
import { guidePaths } from './shared/guideIndex.mjs';
import { storyPaths } from './shared/stories.mjs';

const Stories = React.lazy(() => import('./pages/Stories'));
const Tools = React.lazy(() => import('./pages/Tools'));
const Guides = React.lazy(() => import('./pages/Guides'));
const ValidatePage = React.lazy(() => import('./pages/ValidatePage'));
const DemoRoute = React.lazy(() => import('./demos/DemoRoute'));
const DemoRenderer = React.lazy(() => import('./demos/DemoRenderer'));

const HashScroller = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const targetId = location.hash.slice(1);
    if (!targetId) {
      return;
    }

    let attempts = 0;
    const maxAttempts = 10;
    const retryDelay = 80;

    const scrollToTarget = () => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      if (attempts < maxAttempts) {
        attempts += 1;
        window.setTimeout(scrollToTarget, retryDelay);
      }
    };

    window.setTimeout(scrollToTarget, 0);
    const settleTimer = window.setTimeout(scrollToTarget, 250);

    return () => {
      window.clearTimeout(settleTimer);
    };
  }, [location.hash, location.pathname]);

  return null;
};

// Home page component
const HomePage = () => (
  <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 selection:bg-indigo-500/30">
    <Navbar />
    <main>
      <Hero />
      <TechStack />
      <MobileSectionNav />
      <WhyAgens />
      <Expertise />
      <SectorLinks />
      <Process />
      <Work />
      <FounderMessage />
      <Team />
      <Contact />
    </main>
    <Footer />
  </div>
);

function App() {
  const demoSlugFromHost =
    typeof window !== 'undefined'
      ? getDemoSlugFromHost(window.location.hostname)
      : null;
  const isDemoHost = Boolean(demoSlugFromHost);

  return (
    <BrowserRouter>
      <HashScroller />
      <RouteMeta />
      <React.Suspense fallback={null}>
        <Routes>
          {isDemoHost && demoSlugFromHost ? (
            <Route path="*" element={<DemoRenderer slug={demoSlugFromHost} />} />
          ) : (
            <>
              <Route path="/" element={<HomePage />} />
              <Route path="/en" element={<HomePage />} />
              {storyPaths.map(path => <React.Fragment key={path}><Route path={path} element={<Stories pathname={path} />} /></React.Fragment>)}
              {toolPaths.map(path => <React.Fragment key={path}><Route path={path} element={<Tools />} /></React.Fragment>)}
              {guidePaths.map(path => <React.Fragment key={path}><Route path={path} element={<Guides />} /></React.Fragment>)}
              <Route path="/validate" element={<ValidatePage />} />
              <Route path="/en/validate" element={<ValidatePage />} />
              {sectors.flatMap(sector =>
                (['tr', 'en'] as const).map(language => (
                  <React.Fragment key={sector[language].path}>
                    <Route path={sector[language].path} element={<SectorPage sector={sector} language={language} />} />
                  </React.Fragment>
                ))
              )}
              {services.flatMap(service =>
                (['tr', 'en'] as const).map(language => (
                  <React.Fragment key={service[language].path}>
                    <Route path={service[language].path} element={<ServicePage service={service} language={language} />} />
                  </React.Fragment>
                ))
              )}
              <Route path="/demos/:slug/*" element={<DemoRoute />} />
              <Route path="/en/demos/:slug/*" element={<DemoRoute />} />
            </>
          )}
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}

export default App;
