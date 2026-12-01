import React, { useState } from 'react';
import { Accessibility, Menu, X } from 'lucide-react';
import { isValidEmail } from '../data/impactData';
import type { TranslationBundle } from '../i18n/types';
import type { AccessibilityPreferences, Lang, PageRoute } from '../types/ngo';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { LanternMark } from './Artwork';

export function SiteLayout({
  children,
  lang,
  onLangChange,
  route,
  onNavigate,
  a11yPrefs,
  onA11yChange,
  t,
}: {
  children: React.ReactNode;
  lang: Lang;
  onLangChange: (next: Lang) => void;
  route: PageRoute;
  onNavigate: (nextRoute: PageRoute, opts?: { countryFilter?: 'all' | 'cz' | 'il'; hash?: string }) => void;
  a11yPrefs: AccessibilityPreferences;
  onA11yChange: (next: AccessibilityPreferences) => void;
  t: TranslationBundle;
}) {
  const [a11yOpen, setA11yOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Footer newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError(t.newsletter.invalidEmail);
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  const navItems: { route: PageRoute; label: string; href: string }[] = [
    { route: 'home', label: t.nav.home, href: '#/' },
    { route: 'programs', label: t.nav.programs, href: '#/programs' },
    { route: 'get-involved', label: t.nav.getInvolved, href: '#/get-involved' },
  ];

  const langOptions: { code: Lang; label: string; title: string }[] = [
    { code: 'en', label: 'EN', title: 'English' },
    { code: 'cs', label: 'CS', title: 'Čeština' },
    { code: 'he', label: 'HE', title: 'עברית' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--charcoal)]">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <header className="sticky top-0 z-40 h-16 bg-[#EFF3F6]/95 backdrop-blur-md border-b border-[#123842]/10">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigate('home');
            }}
            className="flex items-center gap-2 text-[#123842] font-display text-base sm:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            <LanternMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <span>{t.brandName}</span>
          </a>

          {/* Zone 2: Clean Text Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#1A1A1A]"
          >
            {navItems.map((item) => {
              const active = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-[#F26B2B] text-[#123842] font-bold'
                      : 'border-transparent hover:border-[#123842]/40 hover:text-[#123842]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language switcher + Accessibility + Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="flex items-center rounded-lg bg-white/85 border border-[#123842]/15 p-0.5"
            >
              {langOptions.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${opt.title} (${opt.label})`}
                    onClick={() => onLangChange(opt.code)}
                    className={`min-w-[28px] sm:min-w-[36px] min-h-[36px] sm:min-h-[38px] px-1.5 sm:px-2 rounded-md text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#123842] text-white'
                        : 'text-[#1A1A1A] hover:bg-[#EFF3F6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-expanded={a11yOpen}
              aria-label={t.a11y.buttonLabel}
              title={t.a11y.buttonLabel}
              onClick={() => setA11yOpen((prev) => !prev)}
              className="min-w-[44px] min-h-[44px] px-2 sm:px-2.5 rounded-lg border border-[#123842]/15 bg-white/85 hover:bg-white text-[#1A1A1A] flex items-center justify-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Accessibility className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline">{t.a11y.buttonLabel}</span>
            </button>

            <a
              href="#/get-involved"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('get-involved', { hash: 'donate-planner' });
              }}
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-sm transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              {t.nav.donateCta}
            </a>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-w-[44px] min-h-[44px] rounded-lg border border-[#123842]/15 bg-white/85 flex items-center justify-center text-[#1A1A1A] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden bg-[#EFF3F6] border-b border-[#123842]/15 px-4 py-4 space-y-2 shadow-lg"
          >
            {navItems.map((item) => {
              const active = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigate(item.route);
                  }}
                  className={`block min-h-[44px] px-3 py-2.5 rounded-xl text-base font-semibold ${
                    active
                      ? 'bg-[#123842] text-white'
                      : 'text-[#1A1A1A] hover:bg-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#/get-involved"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('get-involved', { hash: 'donate-planner' });
              }}
              className="block w-full text-center min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F26B2B] text-[#1A1A1A] font-bold"
            >
              {t.nav.donateCta}
            </a>
          </nav>
        )}
      </header>

      <AccessibilityToolbar
        isOpen={a11yOpen}
        onClose={() => setA11yOpen(false)}
        prefs={a11yPrefs}
        onChange={onA11yChange}
        t={t}
      />

      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        {children}
      </main>

      <footer className="bg-[#123842] text-[#EFF3F6] border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Mission & Brand */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <LanternMark className="w-8 h-8 shrink-0" />
                <span className="font-display text-2xl font-bold text-white">
                  {t.brandName}
                </span>
              </div>
              <p className="text-sm text-[#EFF3F6]/90 leading-relaxed max-w-sm">
                {t.footer.mission}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-base font-bold text-[#FFC857] mb-3">
                {t.footer.navHeading}
              </h2>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.route}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                      }}
                      className="inline-block py-1 text-[#EFF3F6]/90 hover:text-white underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <h3 className="font-display text-base font-bold text-[#FFC857] mt-6 mb-2">
                {t.footer.governanceHeading}
              </h3>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <a
                    href="#/programs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('programs', { hash: 'governance-section' });
                    }}
                    className="inline-block py-0.5 text-[#EFF3F6]/90 hover:text-white underline-offset-4 hover:underline"
                  >
                    {t.footer.safeguardingLink}
                  </a>
                </li>
                <li>
                  <a
                    href="#/programs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('programs', { hash: 'governance-section' });
                    }}
                    className="inline-block py-0.5 text-[#EFF3F6]/90 hover:text-white underline-offset-4 hover:underline"
                  >
                    {t.footer.privacyLink}
                  </a>
                </li>
                <li>
                  <a
                    href="#/programs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('programs', { hash: 'dashboard-section' });
                    }}
                    className="inline-block py-0.5 text-[#EFF3F6]/90 hover:text-white underline-offset-4 hover:underline"
                  >
                    {t.footer.auditLink}
                  </a>
                </li>
              </ul>
            </div>

            {/* Regional Offices (city & district only) */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-base font-bold text-[#FFC857] mb-3">
                {t.footer.officesHeading}
              </h2>
              <ul className="space-y-2 text-xs text-[#EFF3F6]/90">
                {t.offices.map((office) => (
                  <li key={office.id}>
                    <span className="font-semibold text-white">{office.city}</span>
                    <span> · </span>
                    <span>{office.district}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-base font-bold text-[#FFC857] mb-2">
                {t.newsletter.heading}
              </h2>
              <p className="text-xs text-[#EFF3F6]/85 leading-relaxed mb-3">
                {t.newsletter.body}
              </p>
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  {t.newsletter.emailLabel}
                </label>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t.newsletter.emailPlaceholder}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-white text-[#1A1A1A] text-sm placeholder:text-[#3E4752]/70"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.newsletter.submitBtn}
                  </button>
                </div>
                <div aria-live="polite" className="min-h-[20px] text-xs">
                  {newsletterError && (
                    <p className="text-[#FFC857] font-medium">{newsletterError}</p>
                  )}
                  {newsletterSuccess && (
                    <p className="text-[#FFC857] font-semibold">{t.newsletter.successMessage}</p>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFF3F6]/85">
            <p className="max-w-2xl leading-relaxed">{t.footer.honestyNote}</p>
            <p className="shrink-0">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
