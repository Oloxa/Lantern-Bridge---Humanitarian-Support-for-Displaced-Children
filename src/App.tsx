import React, { useCallback, useEffect, useState } from 'react';
import { ScrollLanternTracker } from './components/Artwork';
import { SiteLayout } from './components/SiteLayout';
import { getTranslations } from './i18n';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import type { AccessibilityPreferences, CountryFilter, Lang, PageRoute } from './types/ngo';
import { loadA11yPrefs, loadSavedLang, saveA11yPrefs, saveLang } from './utils/storage';

function parseHashRoute(): { route: PageRoute; countryFilter: CountryFilter } {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/programs')) {
    const queryPart = hash.split('?')[1] ?? '';
    const params = new URLSearchParams(queryPart);
    const c = params.get('country');
    const countryFilter: CountryFilter = c === 'cz' || c === 'il' ? c : 'all';
    return { route: 'programs', countryFilter };
  }
  if (hash.startsWith('#/get-involved')) {
    return { route: 'get-involved', countryFilter: 'all' };
  }
  return { route: 'home', countryFilter: 'all' };
}

function updateMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadSavedLang());
  const [a11yPrefs, setA11yPrefs] = useState<AccessibilityPreferences>(() => loadA11yPrefs());
  const [routeState, setRouteState] = useState<{ route: PageRoute; countryFilter: CountryFilter }>(
    () => parseHashRoute()
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  const t = getTranslations(lang);

  // Sync <html lang>, dir, and dynamic SEO / OpenGraph / hreflang
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'he' ? 'rtl' : 'ltr';
    saveLang(lang);

    const title =
      routeState.route === 'programs'
        ? t.seo.programsTitle
        : routeState.route === 'get-involved'
          ? t.seo.involvedTitle
          : t.seo.homeTitle;
    const desc =
      routeState.route === 'programs'
        ? t.seo.programsDesc
        : routeState.route === 'get-involved'
          ? t.seo.involvedDesc
          : t.seo.homeDesc;

    document.title = title;
    updateMetaTag('meta[name="description"]', desc);
    updateMetaTag('meta[property="og:title"]', title);
    updateMetaTag('meta[property="og:description"]', desc);
    updateMetaTag('meta[name="twitter:title"]', title);
    updateMetaTag('meta[name="twitter:description"]', desc);

    // Maintain hreflang alternate links
    const langs: Lang[] = ['en', 'cs', 'he'];
    langs.forEach((l) => {
      const existing = document.querySelector(`link[rel="alternate"][hreflang="${l}"]`);
      const href = `${window.location.origin}${window.location.pathname}?lang=${l}${window.location.hash}`;
      if (existing) {
        existing.setAttribute('href', href);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', l);
        link.setAttribute('href', href);
        document.head.appendChild(link);
      }
    });
  }, [lang, routeState.route, t]);

  // Sync accessibility preferences to <html> attributes
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-text-size', a11yPrefs.textSize);
    html.setAttribute('data-contrast', a11yPrefs.highContrast ? 'high' : 'normal');
    html.setAttribute('data-readable-font', a11yPrefs.readableFont ? 'true' : 'false');
    html.setAttribute('data-reduce-motion', a11yPrefs.reduceMotion ? 'true' : 'false');
    saveA11yPrefs(a11yPrefs);
  }, [a11yPrefs]);

  // Listen for browser hash back/forward
  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll lantern progress tracker
  useEffect(() => {
    if (a11yPrefs.reduceMotion) return;
    let raf = 0;
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(window.scrollY / maxScroll);
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [a11yPrefs.reduceMotion, routeState.route]);

  const navigateTo = useCallback(
    (
      nextRoute: PageRoute,
      opts?: { countryFilter?: CountryFilter; hash?: string }
    ) => {
      const nextFilter = opts?.countryFilter ?? (nextRoute === 'programs' ? routeState.countryFilter : 'all');
      let targetHash = '#/';
      if (nextRoute === 'programs') {
        targetHash = nextFilter === 'all' ? '#/programs' : `#/programs?country=${nextFilter}`;
      } else if (nextRoute === 'get-involved') {
        targetHash = '#/get-involved';
      }

      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setRouteState({ route: nextRoute, countryFilter: nextFilter });

      if (opts?.hash) {
        window.setTimeout(() => {
          const targetEl = document.getElementById(opts.hash!);
          if (targetEl) {
            targetEl.scrollIntoView({
              behavior: a11yPrefs.reduceMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }, 60);
      } else {
        window.scrollTo({
          top: 0,
          behavior: a11yPrefs.reduceMotion ? 'auto' : 'smooth',
        });
      }
    },
    [a11yPrefs.reduceMotion, routeState.countryFilter]
  );

  const handleCountryFilterChange = useCallback((next: CountryFilter) => {
    const targetHash = next === 'all' ? '#/programs' : `#/programs?country=${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRouteState({ route: 'programs', countryFilter: next });
  }, []);

  return (
    <>
      <ScrollLanternTracker
        progress={scrollProgress}
        reduceMotion={a11yPrefs.reduceMotion}
      />
      <SiteLayout
        lang={lang}
        onLangChange={setLang}
        route={routeState.route}
        onNavigate={navigateTo}
        a11yPrefs={a11yPrefs}
        onA11yChange={setA11yPrefs}
        t={t}
      >
        {routeState.route === 'home' && (
          <HomePage
            t={t}
            lang={lang}
            reduceMotion={a11yPrefs.reduceMotion}
            onNavigate={navigateTo}
          />
        )}
        {routeState.route === 'programs' && (
          <ProgramsPage
            t={t}
            lang={lang}
            reduceMotion={a11yPrefs.reduceMotion}
            countryFilter={routeState.countryFilter}
            onCountryFilterChange={handleCountryFilterChange}
          />
        )}
        {routeState.route === 'get-involved' && (
          <GetInvolvedPage t={t} lang={lang} />
        )}
      </SiteLayout>
    </>
  );
}
