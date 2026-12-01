import React from 'react';
import {
  FINANCIAL_BREAKDOWN_2025,
  TOTAL_OPERATING_BUDGET_EUR,
  formatCurrencyLocale,
  formatNumberLocale,
} from '../data/impactData';
import type { TranslationBundle } from '../i18n/types';
import type { Lang } from '../types/ngo';

export function FinanceDonutChart({
  t,
  lang,
}: {
  t: TranslationBundle;
  lang: Lang;
}) {
  const radius = 72;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const segments = FINANCIAL_BREAKDOWN_2025.map((slice) => {
    const dashLength = (slice.percentage / 100) * circumference;
    const dashOffset = -(cumulativePercent / 100) * circumference;
    cumulativePercent += slice.percentage;
    return {
      ...slice,
      dashLength,
      dashOffset,
      label: t.financeLabels[slice.id],
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* SVG Donut */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="relative w-60 h-60 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label={`${t.home.financeHeading} 84% ${t.financeLabels.programmes}, 9% ${t.financeLabels.administration}, 7% ${t.financeLabels.fundraising}`}
          >
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="rgba(26,26,26,0.08)"
              strokeWidth="28"
            />
            {segments.map((seg) => (
              <circle
                key={seg.id}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="28"
                strokeDasharray={`${seg.dashLength} ${circumference - seg.dashLength}`}
                strokeDashoffset={seg.dashOffset}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <span className="text-3xl font-bold font-display text-[#123842] tabular-nums">
              {formatNumberLocale(84, lang)}%
            </span>
            <span className="text-xs font-medium text-[#3E4752] leading-tight mt-0.5">
              {t.financeLabels.programmes}
            </span>
          </div>
        </div>
        <p className="mt-3 text-sm font-medium text-[#1A1A1A] tabular-nums">
          {t.home.financeTotalLabel}: {formatCurrencyLocale(TOTAL_OPERATING_BUDGET_EUR, 'EUR', lang)}
        </p>
      </div>

      {/* Text alternative table for full WCAG 2.2 AA accessibility */}
      <div className="lg:col-span-7 overflow-x-auto">
        <table className="w-full text-start border-collapse">
          <caption className="sr-only">{t.home.financeHeading}</caption>
          <thead>
            <tr className="border-b border-[#123842]/15 text-xs font-semibold text-[#3E4752]">
              <th scope="col" className="py-3 text-start pe-4">
                {t.financeLabels.categoryCol}
              </th>
              <th scope="col" className="py-3 text-end px-4">
                {t.financeLabels.percentCol}
              </th>
              <th scope="col" className="py-3 text-end ps-4">
                {t.financeLabels.amountCol}
              </th>
            </tr>
          </thead>
          <tbody>
            {segments.map((seg) => (
              <tr key={seg.id} className="border-b border-[#123842]/10">
                <td className="py-4 pe-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3.5 h-3.5 rounded-sm shrink-0 border border-[#123842]/20"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span className="font-medium text-[#1A1A1A]">{seg.label}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-end font-bold text-[#1A1A1A] tabular-nums">
                  {formatNumberLocale(seg.percentage, lang)}%
                </td>
                <td className="py-4 ps-4 text-end text-[#3E4752] tabular-nums">
                  {formatCurrencyLocale(seg.amountEur, 'EUR', lang)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
