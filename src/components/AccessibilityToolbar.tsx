import React, { useEffect, useRef } from 'react';
import { X, RotateCcw } from 'lucide-react';
import type { AccessibilityPreferences, TextSizeMode } from '../types/ngo';
import type { TranslationBundle } from '../i18n/types';
import { DEFAULT_A11Y_PREFS } from '../utils/storage';

export function AccessibilityToolbar({
  isOpen,
  onClose,
  prefs,
  onChange,
  t,
}: {
  isOpen: boolean;
  onClose: () => void;
  prefs: AccessibilityPreferences;
  onChange: (next: AccessibilityPreferences) => void;
  t: TranslationBundle;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const textSizes: { value: TextSizeMode; label: string }[] = [
    { value: 'normal', label: t.a11y.sizeNormal },
    { value: 'large', label: t.a11y.sizeLarge },
    { value: 'xlarge', label: t.a11y.sizeXLarge },
  ];

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="a11y-panel-title"
      className="fixed top-20 end-4 sm:end-6 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white text-[#1A1A1A] shadow-2xl border border-[#1A1A1A]/15 p-5"
    >
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#123842]/10">
        <h2 id="a11y-panel-title" className="font-display text-lg font-bold">
          {t.a11y.panelTitle}
        </h2>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={t.a11y.closePanel}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EFF3F6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <span className="block text-sm font-semibold mb-2">{t.a11y.textSizeLabel}</span>
          <div className="grid grid-cols-3 gap-2">
            {textSizes.map((opt) => {
              const active = prefs.textSize === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...prefs, textSize: opt.value })}
                  className={`min-h-[44px] px-2 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#123842] text-white border-[#123842]'
                      : 'bg-[#EFF3F6] text-[#1A1A1A] border-[#123842]/15 hover:bg-[#E4EBF0]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={prefs.highContrast}
          onClick={() => onChange({ ...prefs, highContrast: !prefs.highContrast })}
          className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-[#123842]/15 flex items-center justify-between gap-3 text-sm font-medium hover:bg-[#EFF3F6] transition-colors cursor-pointer"
        >
          <span>{t.a11y.highContrast}</span>
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
              prefs.highContrast ? 'bg-[#123842] text-white' : 'bg-[#EFF3F6] text-[#1A1A1A]'
            }`}
          >
            {prefs.highContrast ? t.a11y.onLabel : t.a11y.offLabel}
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={prefs.readableFont}
          onClick={() => onChange({ ...prefs, readableFont: !prefs.readableFont })}
          className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-[#123842]/15 flex items-center justify-between gap-3 text-sm font-medium hover:bg-[#EFF3F6] transition-colors cursor-pointer"
        >
          <span>{t.a11y.readableFont}</span>
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
              prefs.readableFont ? 'bg-[#123842] text-white' : 'bg-[#EFF3F6] text-[#1A1A1A]'
            }`}
          >
            {prefs.readableFont ? t.a11y.onLabel : t.a11y.offLabel}
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={prefs.reduceMotion}
          onClick={() => onChange({ ...prefs, reduceMotion: !prefs.reduceMotion })}
          className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-[#123842]/15 flex items-center justify-between gap-3 text-sm font-medium hover:bg-[#EFF3F6] transition-colors cursor-pointer"
        >
          <span>{t.a11y.pauseAnimations}</span>
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
              prefs.reduceMotion ? 'bg-[#123842] text-white' : 'bg-[#EFF3F6] text-[#1A1A1A]'
            }`}
          >
            {prefs.reduceMotion ? t.a11y.onLabel : t.a11y.offLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChange(DEFAULT_A11Y_PREFS)}
          className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#123842]/20 text-sm font-semibold text-[#1A1A1A] hover:bg-[#EFF3F6] flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t.a11y.reset}</span>
        </button>
      </div>
    </div>
  );
}
