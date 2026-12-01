import React from 'react';
import { ArrowRight, ShieldCheck, FileCheck2, Lock } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import {
  HeroBridgeArc,
  HeroDocumentaryMosaic,
  MEDIA_ASSETS,
  PROGRAM_PHOTO_MAP,
  PosterDuotoneIllustration,
  ResilientPhoto,
  StoryScribblePortrait,
  WaveDivider,
} from '../components/Artwork';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinanceDonutChart } from '../components/FinanceDonutChart';
import {
  PROGRAMS_2025,
  computeImpactTotals,
  formatNumberLocale,
} from '../data/impactData';
import type { TranslationBundle } from '../i18n/types';
import type { CountryFilter, Lang, PageRoute } from '../types/ngo';

export function HomePage({
  t,
  lang,
  reduceMotion,
  onNavigate,
}: {
  t: TranslationBundle;
  lang: Lang;
  reduceMotion: boolean;
  onNavigate: (
    nextRoute: PageRoute,
    opts?: { countryFilter?: CountryFilter; hash?: string }
  ) => void;
}) {
  const totals = computeImpactTotals('all');
  const featuredStory = t.stories[0];

  const trustIcons = [FileCheck2, ShieldCheck, Lock];
  const countryImages: Record<'cz' | 'il', string> = {
    cz: MEDIA_ASSETS.hubPrague,
    il: MEDIA_ASSETS.hubTelAviv,
  };

  return (
    <div>
      {/* HERO SECTION: Editorial Documentary Mosaic + Harbour Teal Canvas + Sleek Bridge Ribbon */}
      <section className="relative overflow-hidden bg-[var(--canvas)] bg-dotted-neutral pt-6 pb-10 sm:pt-8 sm:pb-12">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-semibold text-[#123842] tracking-wide mb-3">
                {t.home.heroKicker}
              </p>
              <h1 className="font-display font-black text-[#1A1A1A] text-4xl sm:text-5xl xl:text-[3.5rem] leading-[1.06] tracking-tight">
                {t.home.heroHeadline}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#3E4752] leading-relaxed max-w-xl">
                {t.home.heroSubhead}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="#/get-involved"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('get-involved', { hash: 'donate-planner' });
                  }}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-base transition-colors shadow-sm"
                >
                  {t.home.heroPrimaryCta}
                </a>
                <a
                  href="#/get-involved"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('get-involved');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-white hover:bg-[#E4EBF0] text-[#123842] border border-[#123842]/25 font-bold text-base transition-colors"
                >
                  <span>{t.home.heroSecondaryCta}</span>
                  <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-[#123842]/12 grid grid-cols-3 gap-3 text-start">
                <div>
                  <span className="block font-display text-xl sm:text-2xl font-bold text-[#123842] tabular-nums">
                    {formatNumberLocale(totals.children, lang)}
                  </span>
                  <span className="text-xs text-[#3E4752] leading-snug block">
                    {t.metricsLabels.children}
                  </span>
                </div>
                <div>
                  <span className="block font-display text-xl sm:text-2xl font-bold text-[#123842] tabular-nums">
                    {formatNumberLocale(totals.families, lang)}
                  </span>
                  <span className="text-xs text-[#3E4752] leading-snug block">
                    {t.metricsLabels.families}
                  </span>
                </div>
                <div>
                  <span className="block font-display text-xl sm:text-2xl font-bold text-[#F26B2B] tabular-nums">
                    84%
                  </span>
                  <span className="text-xs text-[#3E4752] leading-snug block">
                    {t.financeLabels.programmes}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroDocumentaryMosaic
                leadAlt={t.home.heroClusterAlt}
                brandLabel={t.brandName}
                pragueLabel={t.home.bridgePrague}
                telAvivLabel={t.home.bridgeTelAviv}
              />
            </div>
          </div>

          <HeroBridgeArc
            pragueLabel={t.home.bridgePrague}
            telAvivLabel={t.home.bridgeTelAviv}
            caption={t.home.bridgeCaption}
            reduceMotion={reduceMotion}
          />
        </div>
      </section>

      {/* OUR PROMISE (Three Pillars) */}
      <section className="py-14 sm:py-18 bg-white border-y border-[#123842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
              {t.home.promiseEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {t.home.promiseHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 pt-7 border-t border-[#123842]/10">
            {t.home.pillars.map((pillar, idx) => (
              <div key={pillar.title} className="space-y-2">
                <span className="inline-block font-display text-2xl font-bold text-[#F26B2B] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3E4752] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO-COUNTRY SPLIT CARDS WITH DOCUMENTARY PHOTOGRAPHY */}
      <section className="py-14 sm:py-18 bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
              {t.home.countriesEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {t.home.countriesHeading}
            </h2>
            <p className="mt-2 text-base text-[#3E4752]">{t.home.countriesIntro}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {t.home.countryCards.map((card) => (
              <article
                key={card.id}
                className="hc-border rounded-3xl bg-white border border-[#123842]/12 shadow-xs overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/9] w-full bg-[#123842] overflow-hidden">
                  <ResilientPhoto
                    src={countryImages[card.id]}
                    alt={`${card.name} — ${card.cities}`}
                    fallbackBg="#123842"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold text-[#3E4752]">{card.cities}</p>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#123842]">
                      {card.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#3E4752] leading-relaxed">
                      {card.focus}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#123842]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#1A1A1A] tabular-nums">
                      {card.metricsLine}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('programs', { countryFilter: card.id })}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#123842] hover:bg-[#0B252C] text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 PHOTO-TOP PROGRAMME TILES */}
      <section className="py-14 sm:py-18 bg-white border-t border-[#123842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.home.programmesEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.home.programmesHeading}
              </h2>
            </div>
            <a
              href="#/programs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('programs');
              }}
              className="inline-flex items-center gap-2 min-h-[44px] font-bold text-sm text-[#123842] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{t.home.programmesViewAll}</span>
              <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROGRAMS_2025.map((prog) => {
              const copy = t.programs[prog.id];
              return (
                <a
                  key={prog.id}
                  href="#/programs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('programs', { hash: `prog-${prog.id}` });
                  }}
                  style={{
                    backgroundColor: prog.tileColor,
                    color: prog.tileTextColor,
                  }}
                  className="group rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-sm"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#123842]">
                    <ResilientPhoto
                      src={PROGRAM_PHOTO_MAP[prog.id]}
                      alt={copy.title}
                      fallbackBg="#123842"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold opacity-90">{copy.countriesLabel}</p>
                      <h3 className="mt-1.5 font-display text-xl font-bold leading-snug">
                        {copy.title}
                      </h3>
                      <p className="mt-2 text-sm opacity-90 leading-snug">
                        {copy.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-current/20 flex items-center justify-between text-xs font-bold">
                      <span>{t.home.programmesViewAll}</span>
                      <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* POSTER-STYLE WINTER APPEAL BAND */}
      <WaveDivider fillColor="#2B0F06" bgColor="#FFFFFF" />
      <section className="bg-poster-ember text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC857]">
              {t.home.posterEyebrow}
            </p>
            <h2 className="mt-3 font-poster uppercase font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-[#EFF3F6]">
              {t.home.posterHeadline}
            </h2>
            <p className="mt-5 font-poster uppercase tracking-wide text-lg sm:text-xl text-[#FFC857] max-w-xl">
              {t.home.posterSubhead}
            </p>
            <div className="mt-8">
              <a
                href="#/get-involved"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('get-involved', { hash: 'donate-planner' });
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-[#FFC857] hover:bg-[#ffd67a] text-[#1A1A1A] font-bold text-base transition-colors"
              >
                <span>{t.home.posterCta}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PosterDuotoneIllustration altText={t.home.posterHeadline} />
          </div>
        </div>
      </section>
      <WaveDivider fillColor="#EFF3F6" bgColor="#F26B2B" />

      {/* IMPACT COUNTERS + 3-PHOTO FIELD STRIP */}
      <section className="py-14 sm:py-18 bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#123842] text-white p-7 sm:p-11 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FFC857]">
                  {t.home.impactEyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
                  {t.home.impactHeading}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#EFF3F6]/90">
                  {t.home.impactSubhead}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('programs', { hash: 'dashboard-section' })}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FFC857] hover:bg-[#ffd67a] text-[#1A1A1A] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.home.finalCtaSecondary}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { key: 'children', val: totals.children, label: t.metricsLabels.children },
                { key: 'families', val: totals.families, label: t.metricsLabels.families },
                { key: 'volunteerHours', val: totals.volunteerHours, label: t.metricsLabels.volunteerHours },
                { key: 'hotMeals', val: totals.hotMeals, label: t.metricsLabels.hotMeals },
                { key: 'schoolKits', val: totals.schoolKits, label: t.metricsLabels.schoolKits },
                { key: 'counsellorSessions', val: totals.counsellorSessions, label: t.metricsLabels.counsellorSessions },
              ].map((stat) => (
                <div
                  key={stat.key}
                  className="rounded-2xl bg-[#0B252C] p-5 border border-white/10 flex flex-col justify-between"
                >
                  <AnimatedCounter
                    value={stat.val}
                    lang={lang}
                    reduceMotion={reduceMotion}
                    className="font-display text-3xl sm:text-4xl font-bold text-[#FFC857]"
                  />
                  <span className="mt-2 text-xs sm:text-sm font-medium text-[#EFF3F6]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* 3-Photo Field Documentary Strip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/15 bg-[#0B252C]">
                <ResilientPhoto
                  src={MEDIA_ASSETS.volunteerPack}
                  alt={t.programs['warm-winters'].title}
                  fallbackBg="#0B252C"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/15 bg-[#0B252C]">
                <ResilientPhoto
                  src={MEDIA_ASSETS.lanternHands}
                  alt={t.programs['learning-lanterns'].title}
                  fallbackBg="#0B252C"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/15 bg-[#0B252C]">
                <ResilientPhoto
                  src={MEDIA_ASSETS.holidayTable}
                  alt={t.programs['holiday-of-hope'].title}
                  fallbackBg="#0B252C"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPOSITE STORY SPOTLIGHT */}
      <section className="py-14 sm:py-18 bg-white border-y border-[#123842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <StoryScribblePortrait variant="cz" altText={featuredStory.title} />
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
              {t.home.storyEyebrow} · {featuredStory.countryLabel} · {featuredStory.city}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {t.home.storyHeading}
            </h2>
            <blockquote className="font-display text-xl sm:text-2xl italic text-[#123842] leading-relaxed">
              {featuredStory.quote}
            </blockquote>
            <p className="text-base text-[#3E4752] leading-relaxed max-w-3xl">
              {featuredStory.narrative}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#1A1A1A]">{featuredStory.attribution}</p>
                <p className="text-xs text-[#3E4752]">{featuredStory.anonymisedNote}</p>
              </div>
              <a
                href="#/programs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('programs', { hash: 'stories-section' });
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#E4EBF0] hover:bg-[#D7E0E7] text-[#1A1A1A] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.home.storyReadMore}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINANCIAL TRANSPARENCY DONUT + TRUST CREDENTIALS */}
      <section className="py-14 sm:py-18 bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="rounded-3xl bg-white p-7 sm:p-10 border border-[#123842]/12 shadow-xs">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.home.financeEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.home.financeHeading}
              </h2>
              <p className="mt-2.5 text-base text-[#3E4752] leading-relaxed">
                {t.home.financeIntro}
              </p>
            </div>
            <FinanceDonutChart t={t} lang={lang} />
          </div>

          <div>
            <div className="max-w-2xl mb-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.home.trustEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.home.trustHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.home.trustItems.map((item, idx) => {
                const Icon = trustIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white p-6 border border-[#123842]/12 space-y-2.5"
                  >
                    <div className="flex items-center gap-3 text-[#123842]">
                      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold">{item.code}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#3E4752] leading-relaxed">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MINI FAQ & FINAL CTA */}
      <section className="py-14 sm:py-18 bg-white border-t border-[#123842]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.home.faqEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.home.faqHeading}
              </h2>
            </div>
            <a
              href="#/get-involved"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('get-involved', { hash: 'faq-section' });
              }}
              className="inline-flex items-center gap-2 min-h-[44px] font-bold text-sm text-[#123842] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{t.home.faqAllLink}</span>
              <ArrowRight className="w-4 h-4 rtl-flip" aria-hidden="true" />
            </a>
          </div>

          <FaqAccordion items={t.homeFaqs} idPrefix="home-faq" />

          <div className="mt-14 rounded-3xl bg-[#E4EBF0] border border-[#123842]/12 p-8 sm:p-11 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A] max-w-2xl mx-auto">
              {t.home.finalCtaHeading}
            </h2>
            <p className="mt-3 text-base text-[#3E4752] max-w-xl mx-auto leading-relaxed">
              {t.home.finalCtaBody}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#/get-involved"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('get-involved');
                }}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-base transition-colors"
              >
                {t.home.finalCtaPrimary}
              </a>
              <a
                href="#/programs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('programs');
                }}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-xl bg-[#123842] hover:bg-[#0B252C] text-white font-bold text-base transition-colors"
              >
                {t.home.finalCtaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
