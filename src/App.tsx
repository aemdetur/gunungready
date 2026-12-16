/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MountainExplorer } from './components/MountainExplorer';
import { Footer } from './components/Footer';
import { Mountain } from './data/mountains';
import { LanguageProvider } from './context/LanguageContext';
import { InvisibleBacksound } from './components/InvisibleBacksound';
import { DataProvider, useData } from './GUIDE/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import {
  FeatureRegistryConfig,
  CoreFeatureKey,
  getFeatureRegistry,
  FEATURE_REGISTRY_UPDATED_EVENT
} from './utils/featureFlagsStorage';

// Route & tab-level code splitting for faster initial boot and smaller production chunks
const GuideAdminPortal = lazy(() =>
  import('./GUIDE').then((m) => ({ default: m.GuideAdminPortal }))
);
const TektokExplorer = lazy(() =>
  import('./components/TektokExplorer').then((m) => ({ default: m.TektokExplorer }))
);
const ReadinessAudit = lazy(() =>
  import('./components/ReadinessAudit').then((m) => ({ default: m.ReadinessAudit }))
);
const GearPacker = lazy(() =>
  import('./components/GearPacker').then((m) => ({ default: m.GearPacker }))
);
const LogisticsCalculator = lazy(() =>
  import('./components/LogisticsCalculator').then((m) => ({ default: m.LogisticsCalculator }))
);
const EmergencyProtocol = lazy(() =>
  import('./components/EmergencyProtocol').then((m) => ({ default: m.EmergencyProtocol }))
);
const TripPlanner = lazy(() =>
  import('./components/TripPlanner').then((m) => ({ default: m.TripPlanner }))
);
const BlogExplorer = lazy(() =>
  import('./components/BlogExplorer').then((m) => ({ default: m.BlogExplorer }))
);
const EShopExplorer = lazy(() =>
  import('./components/EShopExplorer').then((m) => ({ default: m.EShopExplorer }))
);
const VisitorFeedbackSection = lazy(() =>
  import('./components/VisitorFeedbackSection').then((m) => ({ default: m.VisitorFeedbackSection }))
);
const CustomFeaturePage = lazy(() =>
  import('./components/CustomFeaturePage').then((m) => ({ default: m.CustomFeaturePage }))
);
const MapAppsExplorer = lazy(() =>
  import('./components/MapAppsExplorer').then((m) => ({ default: m.MapAppsExplorer }))
);

function SectionLoader() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 px-4 py-16 text-slate-400">
      <div className="h-9 w-9 rounded-full border-2 border-emerald-500/30 border-t-emerald-400 animate-spin" />
      <span className="text-xs font-mono tracking-wider uppercase text-emerald-400/80">
        Memuat modul GunungReady...
      </span>
    </div>
  );
}

function isGuidePath(): boolean {
  try {
    const path = window.location.pathname.toUpperCase();
    const hash = window.location.hash.toUpperCase();
    return (
      path === '/GUIDE' ||
      path === '/GUIDE/' ||
      path.endsWith('/GUIDE') ||
      path.endsWith('/GUIDE/') ||
      hash === '#/GUIDE' ||
      hash === '#GUIDE'
    );
  } catch {
    return false;
  }
}

function MainApp() {
  const { mountains } = useData();
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [featureRegistry, setFeatureRegistry] = useState<FeatureRegistryConfig>(() => getFeatureRegistry());
  const [selectedMountain, setSelectedMountain] = useState<Mountain>(() => mountains[0] || ({} as Mountain));
  const [focusMountainId, setFocusMountainId] = useState<string | null>(null);

  useEffect(() => {
    const syncFeatures = () => setFeatureRegistry(getFeatureRegistry());
    window.addEventListener(FEATURE_REGISTRY_UPDATED_EVENT, syncFeatures);
    window.addEventListener('storage', syncFeatures);
    return () => {
      window.removeEventListener(FEATURE_REGISTRY_UPDATED_EVENT, syncFeatures);
      window.removeEventListener('storage', syncFeatures);
    };
  }, []);

  // Automatically return to 'explore' if the active tab is disabled or removed by Admin AI
  useEffect(() => {
    if (activeTab === 'explore') return;
    if (activeTab.startsWith('custom:')) {
      const cfId = activeTab.slice('custom:'.length);
      const exists = featureRegistry.customFeatures.some((cf) => cf.id === cfId && cf.enabled);
      if (!exists) setActiveTab('explore');
      return;
    }
    const coreKey = activeTab as CoreFeatureKey;
    if (coreKey in featureRegistry.coreFeatures && !featureRegistry.coreFeatures[coreKey]) {
      setActiveTab('explore');
    }
  }, [activeTab, featureRegistry]);

  // Synchronize selectedMountain if mountains list updates
  useEffect(() => {
    if (mountains.length > 0 && (!selectedMountain.id || !mountains.some(m => m.id === selectedMountain.id))) {
      setSelectedMountain(mountains[0]);
    }
  }, [mountains, selectedMountain.id]);

  const [isGuideRoute, setIsGuideRoute] = useState<boolean>(isGuidePath());

  useEffect(() => {
    const onLocationChange = () => {
      setIsGuideRoute(isGuidePath());
    };

    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const handleNavigateHome = () => {
    try {
      window.history.pushState(null, '', '/');
    } catch {}
    setIsGuideRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If URL path is /GUIDE, render GUIDE Admin Portal (Login / Dashboard)
  if (isGuideRoute) {
    return (
      <Suspense fallback={<SectionLoader />}>
        <GuideAdminPortal onNavigateHome={handleNavigateHome} />
      </Suspense>
    );
  }

  const handleSelectMountainForAudit = (mountain: Mountain) => {
    setSelectedMountain(mountain);
    setActiveTab('audit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMountainForGear = (mountain: Mountain) => {
    setSelectedMountain(mountain);
    setActiveTab('gear');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroStartAudit = (mountainId?: string) => {
    if (mountainId) {
      const found = mountains.find((m) => m.id === mountainId);
      if (found) setSelectedMountain(found);
    }
    setActiveTab('audit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroExploreMountains = (mountainId?: string) => {
    if (mountainId) {
      const found = mountains.find((m) => m.id === mountainId);
      if (found) setSelectedMountain(found);
      setFocusMountainId(mountainId);
    }
    setActiveTab('explore');
    setTimeout(() => {
      const el = document.getElementById('explore-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
      <div
        className="min-h-screen w-full max-w-full overflow-x-hidden text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-main, #040d09)',
          color: 'var(--theme-text-primary, #f1f5f9)'
        }}
      >
        {/* Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onSelectMountain={(id) => handleHeroExploreMountains(id)}
        />

        {/* Dynamic Main Body Content Based on Active Navigation Tab */}
        <main className="flex-1">
          {activeTab === 'explore' && (
            <>
              <HeroSection
                onStartAudit={handleHeroStartAudit}
                onExploreMountains={handleHeroExploreMountains}
                onOpenGear={() => setActiveTab('gear')}
                onOpenTektok={() => setActiveTab('tektok')}
                onOpenEShop={() => setActiveTab('eshop')}
              />
              <div id="explore-section">
                <MountainExplorer
                  onSelectMountainForAudit={handleSelectMountainForAudit}
                  onSelectMountainForGear={handleSelectMountainForGear}
                  focusMountainId={focusMountainId}
                />
              </div>
            </>
          )}

          {activeTab !== 'explore' && (
            <Suspense fallback={<SectionLoader />}>
              {activeTab === 'tektok' && <TektokExplorer />}

              {activeTab === 'audit' && (
                <ReadinessAudit
                  selectedMountain={selectedMountain}
                  onSelectMountain={setSelectedMountain}
                  onGoToGear={() => setActiveTab('gear')}
                />
              )}

              {activeTab === 'gear' && (
                <GearPacker initialMountainName={selectedMountain.name} />
              )}

              {activeTab === 'logistics' && <LogisticsCalculator />}

              {activeTab === 'planner' && <TripPlanner initialMountain={selectedMountain} />}

              {activeTab === 'emergency' && <EmergencyProtocol />}

              {activeTab === 'blog' && (
                <BlogExplorer onSelectMountain={handleHeroExploreMountains} />
              )}

              {activeTab === 'eshop' && <EShopExplorer />}

              {activeTab === 'visitor' && featureRegistry.coreFeatures.visitor && (
                <VisitorFeedbackSection />
              )}

              {activeTab === 'mapapps' && <MapAppsExplorer />}

              {activeTab.startsWith('custom:') && (() => {
                const cfId = activeTab.slice('custom:'.length);
                const activeCustom = featureRegistry.customFeatures.find((cf) => cf.id === cfId && cf.enabled);
                return activeCustom ? <CustomFeaturePage feature={activeCustom} /> : null;
              })()}
            </Suspense>
          )}
        </main>

        {/* Footer */}
        <Footer setActiveTab={setActiveTab} />

        {/* Invisible Backsound */}
        <InvisibleBacksound />
      </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <LanguageProvider>
          <MainApp />
        </LanguageProvider>
      </DataProvider>
    </ThemeProvider>
  );
}
