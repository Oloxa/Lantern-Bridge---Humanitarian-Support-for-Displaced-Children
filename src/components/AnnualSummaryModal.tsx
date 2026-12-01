import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  PROGRAMS_2025,
  computeImpactTotals,
  formatNumberLocale,
  getProgramTotals,
} from '../data/impactData';
import type { TranslationBundle } from '../i18n/types';
import type { Lang } from '../types/ngo';

export function AnnualSummaryModal({
  isOpen,
  onClose,
  t,
  lang,
}: {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationBundle;
  lang: Lang;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      prevFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const czTotals = computeImpactTotals('cz');
  const ilTotals = computeImpactTotals('il');
  const grandTotals = computeImpactTotals('all');

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="annual-summary-title"
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-[#1A1A1A] shadow-2xl border border-[#1A1A1A]/15 p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#123842]/12">
          <div>
            <h2 id="annual-summary-title" className="font-display text-2xl sm:text-3xl font-bold text-[#123842]">
              {t.programsPage.summaryModal.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#3E4752] max-w-3xl">
              {t.programsPage.summaryModal.subtitle}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.programsPage.summaryModal.close}
            className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-[#EFF3F6] hover:bg-[#E4EBF0] text-[#1A1A1A] flex items-center justify-center gap-1.5 text-sm font-semibold shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.programsPage.summaryModal.close}</span>
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b-2 border-[#123842] text-xs font-bold text-[#123842]">
                <th scope="col" className="py-3 pe-4 text-start">
                  {t.programsPage.summaryModal.programmeCol}
                </th>
                <th scope="col" className="py-3 px-3 text-end">
                  {t.metricsLabels.children}
                </th>
                <th scope="col" className="py-3 px-3 text-end">
                  {t.metricsLabels.families}
                </th>
                <th scope="col" className="py-3 px-3 text-end">
                  {t.metricsLabels.volunteerHours}
                </th>
                <th scope="col" className="py-3 px-3 text-end">
                  {t.metricsLabels.hotMeals}
                </th>
                <th scope="col" className="py-3 px-3 text-end">
                  {t.metricsLabels.schoolKits}
                </th>
                <th scope="col" className="py-3 ps-3 text-end">
                  {t.metricsLabels.counsellorSessions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123842]/10">
              {PROGRAMS_2025.map((prog) => {
                const row = getProgramTotals(prog, 'all');
                return (
                  <tr key={prog.id} className="hover:bg-[#EFF3F6]/70">
                    <th scope="row" className="py-3.5 pe-4 text-start font-semibold text-[#1A1A1A]">
                      {t.programs[prog.id].title}
                    </th>
                    <td className="py-3.5 px-3 text-end tabular-nums">
                      {formatNumberLocale(row.children, lang)}
                    </td>
                    <td className="py-3.5 px-3 text-end tabular-nums">
                      {formatNumberLocale(row.families, lang)}
                    </td>
                    <td className="py-3.5 px-3 text-end tabular-nums">
                      {formatNumberLocale(row.volunteerHours, lang)}
                    </td>
                    <td className="py-3.5 px-3 text-end tabular-nums">
                      {formatNumberLocale(row.hotMeals, lang)}
                    </td>
                    <td className="py-3.5 px-3 text-end tabular-nums">
                      {formatNumberLocale(row.schoolKits, lang)}
                    </td>
                    <td className="py-3.5 ps-3 text-end tabular-nums">
                      {formatNumberLocale(row.counsellorSessions, lang)}
                    </td>
                  </tr>
                );
              })}

              <tr className="bg-[#EFF3F6] font-medium">
                <th scope="row" className="py-3 pe-4 text-start text-[#123842]">
                  {t.programsPage.summaryModal.czRow}
                </th>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(czTotals.children, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(czTotals.families, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(czTotals.volunteerHours, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(czTotals.hotMeals, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(czTotals.schoolKits, lang)}</td>
                <td className="py-3 ps-3 text-end tabular-nums">{formatNumberLocale(czTotals.counsellorSessions, lang)}</td>
              </tr>

              <tr className="bg-[#EFF3F6] font-medium">
                <th scope="row" className="py-3 pe-4 text-start text-[#123842]">
                  {t.programsPage.summaryModal.ilRow}
                </th>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(ilTotals.children, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(ilTotals.families, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(ilTotals.volunteerHours, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(ilTotals.hotMeals, lang)}</td>
                <td className="py-3 px-3 text-end tabular-nums">{formatNumberLocale(ilTotals.schoolKits, lang)}</td>
                <td className="py-3 ps-3 text-end tabular-nums">{formatNumberLocale(ilTotals.counsellorSessions, lang)}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#123842] bg-[#123842] text-white font-bold">
                <th scope="row" className="py-4 pe-4 ps-3 text-start rounded-es-xl">
                  {t.programsPage.summaryModal.totalRow}
                </th>
                <td className="py-4 px-3 text-end tabular-nums">{formatNumberLocale(grandTotals.children, lang)}</td>
                <td className="py-4 px-3 text-end tabular-nums">{formatNumberLocale(grandTotals.families, lang)}</td>
                <td className="py-4 px-3 text-end tabular-nums">{formatNumberLocale(grandTotals.volunteerHours, lang)}</td>
                <td className="py-4 px-3 text-end tabular-nums">{formatNumberLocale(grandTotals.hotMeals, lang)}</td>
                <td className="py-4 px-3 text-end tabular-nums">{formatNumberLocale(grandTotals.schoolKits, lang)}</td>
                <td className="py-4 ps-3 pe-3 text-end tabular-nums rounded-ee-xl">
                  {formatNumberLocale(grandTotals.counsellorSessions, lang)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="mt-5 text-xs text-[#3E4752]">{t.programsPage.summaryModal.note}</p>
      </div>
    </div>
  );
}
