import React, { useState } from 'react';
import { ChevronDown, FileSpreadsheet } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AnnualSummaryModal } from '../components/AnnualSummaryModal';
import {
  MEDIA_ASSETS,
  PROGRAM_PHOTO_MAP,
  ResilientPhoto,
  StoryScribblePortrait,
} from '../components/Artwork';
import {
  PROGRAMS_2025,
  computeImpactTotals,
  filterProgramsByCountry,
  formatNumberLocale,
  getProgramTotals,
} from '../data/impactData';
import type { TranslationBundle } from '../i18n/types';
import type { CountryFilter, Lang } from '../types/ngo';

export function ProgramsPage({
  t,
  lang,
  reduceMotion,
  countryFilter,
  onCountryFilterChange,
}: {
  t: TranslationBundle;
  lang: Lang;
  reduceMotion: boolean;
  countryFilter: CountryFilter;
  onCountryFilterChange: (next: CountryFilter) => void;
}) {
  const [expandedProgId, setExpandedProgId] = useState<string>('warm-winters');
  const [summaryOpen, setSummaryOpen] = useState(false);

  const visiblePrograms = filterProgramsByCountry(countryFilter, PROGRAMS_2025);
  const filteredTotals = computeImpactTotals(countryFilter, visiblePrograms);
  const maxProgramChildren = Math.max(
    ...visiblePrograms.map((p) => getProgramTotals(p, countryFilter).children),
    1
  );

  const tabs: { id: CountryFilter; label: string }[] = [
    { id: 'all', label: t.programsPage.tabAll },
    { id: 'cz', label: t.programsPage.tabCz },
    { id: 'il', label: t.programsPage.tabIl },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const nextIdx = (idx + delta + tabs.length) % tabs.length;
      onCountryFilterChange(tabs[nextIdx].id);
    }
  };

  return (
    <div className="pb-16">
      {/* Page Intro + Country Filter Tabs + Summary Modal Button */}
      <section className="bg-white border-b border-[#123842]/10 pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.programsPage.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1A1A1A]">
                {t.programsPage.heading}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#3E4752] leading-relaxed">
                {t.programsPage.intro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSummaryOpen(true)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <FileSpreadsheet className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.programsPage.openSummaryBtn}</span>
            </button>
          </div>

          {/* Country Filter Tablist */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span id="country-filter-label" className="text-sm font-semibold text-[#3E4752]">
              {t.programsPage.filterLabel}:
            </span>
            <div
              role="tablist"
              aria-labelledby="country-filter-label"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#E4EBF0] border border-[#123842]/12"
            >
              {tabs.map((tab, idx) => {
                const selected = countryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => onCountryFilterChange(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-[#123842] text-white shadow-xs'
                        : 'text-[#1A1A1A] hover:bg-white/75'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FIVE PHOTOGRAPHIC PROGRAMME ACCORDION CARDS */}
      <section className="py-12 sm:py-16 bg-[var(--canvas)]" aria-live="polite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {visiblePrograms.map((prog) => {
            const copy = t.programs[prog.id];
            const stats = getProgramTotals(prog, countryFilter);
            const isExpanded = expandedProgId === prog.id;
            const detailsId = `prog-details-${prog.id}`;

            return (
              <article
                id={`prog-${prog.id}`}
                key={prog.id}
                className="hc-border rounded-3xl bg-white border border-[#123842]/12 shadow-xs overflow-hidden transition-all duration-200"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-72 shrink-0 aspect-[4/3] lg:aspect-auto bg-[#123842] overflow-hidden">
                    <ResilientPhoto
                      src={PROGRAM_PHOTO_MAP[prog.id]}
                      alt={copy.title}
                      fallbackBg="#123842"
                      className="w-full h-full object-cover min-h-[190px]"
                    />
                  </div>

                  <div className="flex-1 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3E4752]">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: prog.tileColor }}
                          aria-hidden="true"
                        />
                        <span>{copy.countriesLabel}</span>
                        {prog.pilotInCz && countryFilter === 'cz' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#123842] font-bold">
                              {t.programsPage.pilotBadgeText}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                        {copy.title}
                      </h2>
                      <p className="text-base text-[#3E4752] leading-relaxed">{copy.summary}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
                      <div className="flex flex-wrap gap-5 text-sm">
                        <div>
                          <span className="block text-xs text-[#3E4752]">
                            {t.metricsLabels.children}
                          </span>
                          <span className="font-display text-2xl font-bold text-[#123842] tabular-nums">
                            {formatNumberLocale(stats.children, lang)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs text-[#3E4752]">
                            {t.metricsLabels.families}
                          </span>
                          <span className="font-display text-2xl font-bold text-[#1A1A1A] tabular-nums">
                            {formatNumberLocale(stats.families, lang)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        onClick={() =>
                          setExpandedProgId((prev) => (prev === prog.id ? '' : prog.id))
                        }
                        className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#E4EBF0] hover:bg-[#D7E0E7] text-[#1A1A1A] font-bold text-sm transition-colors cursor-pointer"
                      >
                        <span>
                          {isExpanded ? t.programsPage.accordionHide : t.programsPage.accordionShow}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  id={detailsId}
                  hidden={!isExpanded}
                  className="px-6 sm:px-8 pb-8 pt-5 border-t border-[#123842]/10 bg-[#E4EBF0]/60"
                >
                  <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                    <div>
                      <dt className="font-bold text-[#123842] mb-1">
                        {t.programsPage.fieldLabels.who}
                      </dt>
                      <dd className="text-[#3E4752] leading-relaxed">{copy.who}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#123842] mb-1">
                        {t.programsPage.fieldLabels.what}
                      </dt>
                      <dd className="text-[#3E4752] leading-relaxed">{copy.what}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#123842] mb-1">
                        {t.programsPage.fieldLabels.where}
                      </dt>
                      <dd className="text-[#3E4752] leading-relaxed">{copy.where}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#123842] mb-1">
                        {t.programsPage.fieldLabels.frequency}
                      </dt>
                      <dd className="text-[#3E4752] leading-relaxed">{copy.frequency}</dd>
                    </div>
                    <div className="md:col-span-2">
                      <dt className="font-bold text-[#123842] mb-1">
                        {t.programsPage.fieldLabels.deliveredBy}
                      </dt>
                      <dd className="text-[#3E4752] leading-relaxed">{copy.deliveredBy}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* YEAR IN NUMBERS DASHBOARD */}
      <section
        id="dashboard-section"
        className="py-14 sm:py-16 bg-[#123842] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFC857]">
                {t.programsPage.dashboardEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
                {t.programsPage.dashboardHeading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#EFF3F6]/90">
                {t.programsPage.dashboardSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSummaryOpen(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FFC857] hover:bg-[#ffd67a] text-[#1A1A1A] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.programsPage.openSummaryBtn}</span>
            </button>
          </div>

          {/* 6 KPI cards matching filter */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { key: 'children', val: filteredTotals.children, label: t.metricsLabels.children },
              { key: 'families', val: filteredTotals.families, label: t.metricsLabels.families },
              { key: 'volunteerHours', val: filteredTotals.volunteerHours, label: t.metricsLabels.volunteerHours },
              { key: 'hotMeals', val: filteredTotals.hotMeals, label: t.metricsLabels.hotMeals },
              { key: 'schoolKits', val: filteredTotals.schoolKits, label: t.metricsLabels.schoolKits },
              { key: 'counsellorSessions', val: filteredTotals.counsellorSessions, label: t.metricsLabels.counsellorSessions },
            ].map((item) => (
              <div
                key={item.key}
                className="rounded-2xl bg-[#0B252C] border border-white/10 p-5"
              >
                <AnimatedCounter
                  value={item.val}
                  lang={lang}
                  reduceMotion={reduceMotion}
                  className="font-display text-3xl font-bold text-[#FFC857]"
                />
                <span className="mt-2 block text-xs text-[#EFF3F6]">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Proportional Bars + Documentary Volunteer Depot Photo */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-[#0B252C] border border-white/10 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-bold text-white">
                {t.metricsLabels.children}
              </h3>
              <div className="space-y-4">
                {visiblePrograms.map((prog) => {
                  const count = getProgramTotals(prog, countryFilter).children;
                  const pct = Math.round((count / maxProgramChildren) * 100);
                  const useAmber =
                    prog.tileColor === '#123842' || prog.tileColor === '#255763';
                  return (
                    <div key={prog.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[#EFF3F6]">
                          {t.programs[prog.id].title}
                        </span>
                        <span className="font-bold text-[#FFC857] tabular-nums">
                          {formatNumberLocale(count, lang)}
                        </span>
                      </div>
                      <div className="w-full h-3.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: useAmber ? '#FFC857' : '#F26B2B',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/10 bg-[#0B252C] min-h-[240px]">
              <ResilientPhoto
                src={MEDIA_ASSETS.volunteerPack}
                alt={t.programsPage.dashboardHeading}
                fallbackBg="#0B252C"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE 2023 -> 2026 */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#123842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
              {t.programsPage.timelineEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {t.programsPage.timelineHeading}
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.timeline.map((step) => (
              <li
                key={step.year}
                className="rounded-2xl bg-[var(--canvas)] p-6 border border-[#123842]/12 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#123842]/12">
                    <span className="font-display text-3xl font-black text-[#123842] tabular-nums">
                      {step.year}
                    </span>
                    <span className="text-xs font-semibold text-[#3E4752]">
                      {step.quarter}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#1A1A1A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3E4752] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMPOSITE STORIES (BOTH COUNTRIES) */}
      <section id="stories-section" className="py-14 sm:py-16 bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
              {t.programsPage.storiesEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {t.programsPage.storiesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {t.stories.map((story) => (
              <article
                key={story.id}
                className="rounded-3xl bg-white p-7 sm:p-8 border border-[#123842]/12 shadow-xs space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5">
                    <StoryScribblePortrait variant={story.id} altText={story.title} />
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <p className="text-xs font-bold text-[#123842]">
                      {story.countryLabel} · {story.city}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#1A1A1A]">
                      {story.title}
                    </h3>
                    <blockquote className="font-display italic text-lg text-[#123842]">
                      {story.quote}
                    </blockquote>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#3E4752] leading-relaxed">
                  {story.narrative}
                </p>
                <div className="pt-4 border-t border-[#123842]/10 text-xs text-[#3E4752]">
                  <p className="font-bold text-[#1A1A1A]">{story.attribution}</p>
                  <p className="mt-0.5">{story.anonymisedNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MONITORING & EVALUATION + SAFEGUARDING & AUDIT */}
      <section
        id="governance-section"
        className="py-14 sm:py-16 bg-white border-t border-[#123842]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="max-w-3xl mb-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.programsPage.meEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.programsPage.meHeading}
              </h2>
              <p className="mt-2.5 text-base text-[#3E4752] leading-relaxed">
                {t.programsPage.meBody}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.programsPage.meSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl bg-[#E4EBF0] p-6 border border-[#123842]/12 space-y-2"
                >
                  <h3 className="font-display text-lg font-bold text-[#123842]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#3E4752] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="max-w-2xl mb-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.programsPage.governanceEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.programsPage.governanceHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.programsPage.governanceCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-[var(--canvas)] p-6 sm:p-7 border border-[#123842]/12 space-y-2.5"
                >
                  <p className="text-xs font-bold text-[#123842]">{card.summary}</p>
                  <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#3E4752] leading-relaxed">{card.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AnnualSummaryModal
        isOpen={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        t={t}
        lang={lang}
      />
    </div>
  );
}
