import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import {
  GiftTierIllustration,
  MEDIA_ASSETS,
  ResilientPhoto,
} from '../components/Artwork';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  DEFAULT_CURRENCY_BY_LANG,
  GIFT_TIER_BASE_EUR,
  convertEurToCurrency,
  formatCurrencyLocale,
  validateDonationForm,
  validatePartnerForm,
  validateVolunteerForm,
} from '../data/impactData';
import type { TranslationBundle } from '../i18n/types';
import type { CurrencyCode, Lang } from '../types/ngo';

export function GetInvolvedPage({
  t,
  lang,
}: {
  t: TranslationBundle;
  lang: Lang;
}) {
  // Donation Demo State
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('monthly');
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY_BY_LANG[lang]);
  const [selectedTierIdx, setSelectedTierIdx] = useState<number>(1);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorNote, setDonorNote] = useState('');
  const [donorAck, setDonorAck] = useState(false);
  const [donorErrors, setDonorErrors] = useState<Record<string, string>>({});
  const [donorSubmitted, setDonorSubmitted] = useState(false);

  // Sync currency automatically when language changes
  useEffect(() => {
    setCurrency(DEFAULT_CURRENCY_BY_LANG[lang]);
  }, [lang]);

  // Partner Form State
  const [companyName, setCompanyName] = useState('');
  const [partnerContact, setPartnerContact] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerType, setPartnerType] = useState('');
  const [partnerMessage, setPartnerMessage] = useState('');
  const [partnerErrors, setPartnerErrors] = useState<Record<string, string>>({});
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  // Volunteer Form State
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volCountry, setVolCountry] = useState<'' | 'cz' | 'il'>('');
  const [volRole, setVolRole] = useState('');
  const [volConsent, setVolConsent] = useState(false);
  const [volErrors, setVolErrors] = useState<Record<string, string>>({});
  const [volSubmitted, setVolSubmitted] = useState(false);

  const tierAmounts = GIFT_TIER_BASE_EUR.map((eur) => convertEurToCurrency(eur, currency));
  const activeAmount =
    customAmount.trim() !== '' ? Number(customAmount) : tierAmounts[selectedTierIdx];
  const activeTierCopy = t.giftTiers[selectedTierIdx] ?? t.giftTiers[0];

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateDonationForm({
      amount: activeAmount,
      fullName: donorName,
      email: donorEmail,
      agreedHonestyNote: donorAck,
    });
    if (!res.valid) {
      setDonorErrors(res.errors);
      return;
    }
    setDonorErrors({});
    setDonorSubmitted(true);
  };

  const resetDonation = () => {
    setDonorSubmitted(false);
    setDonorName('');
    setDonorEmail('');
    setDonorNote('');
    setDonorAck(false);
    setCustomAmount('');
    setDonorErrors({});
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validatePartnerForm({
      companyName,
      contactName: partnerContact,
      email: partnerEmail,
      partnershipType: partnerType,
    });
    if (!res.valid) {
      setPartnerErrors(res.errors);
      return;
    }
    setPartnerErrors({});
    setPartnerSubmitted(true);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateVolunteerForm({
      fullName: volName,
      email: volEmail,
      country: volCountry,
      role: volRole,
      safeguardingConsent: volConsent,
    });
    if (!res.valid) {
      setVolErrors(res.errors);
      return;
    }
    setVolErrors({});
    setVolSubmitted(true);
  };

  const filteredRoles = volCountry
    ? t.volunteerRoles.filter((r) => r.country === volCountry)
    : t.volunteerRoles;

  const czOffices = t.offices.filter((o) => o.country === 'cz');
  const ilOffices = t.offices.filter((o) => o.country === 'il');

  return (
    <div className="pb-16">
      {/* Intro */}
      <section className="bg-white border-b border-[#123842]/10 pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
            {t.involvedPage.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1A1A1A]">
            {t.involvedPage.heading}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#3E4752] leading-relaxed">
            {t.involvedPage.intro}
          </p>
        </div>
      </section>

      {/* DONATE DEMO SECTION */}
      <section id="donate-planner" className="py-12 sm:py-16 bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#123842]/12 shadow-sm p-6 sm:p-10">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.involvedPage.donateSection.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.involvedPage.donateSection.heading}
              </h2>
              <p className="mt-2 text-base text-[#3E4752]">
                {t.involvedPage.donateSection.intro}
              </p>
            </div>

            {donorSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-[#E4EBF0] border border-[#123842]/30 p-8 max-w-2xl space-y-4"
              >
                <div className="flex items-center gap-3 text-[#123842]">
                  <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold">
                    {t.involvedPage.donateSection.successTitle}
                  </h3>
                </div>
                <p className="text-base text-[#1A1A1A] leading-relaxed">
                  {t.involvedPage.donateSection.successBody}
                </p>
                <p className="text-sm font-semibold text-[#3E4752] tabular-nums">
                  {donorName} · {formatCurrencyLocale(activeAmount, currency, lang)} (
                  {frequency === 'monthly'
                    ? t.involvedPage.donateSection.monthly
                    : t.involvedPage.donateSection.oneTime}
                  )
                </p>
                <button
                  type="button"
                  onClick={resetDonation}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#123842] hover:bg-[#0B252C] text-white font-bold text-sm cursor-pointer"
                >
                  {t.involvedPage.donateSection.resetBtn}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Left: Tier selector & What your gift provides */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="block text-xs font-bold text-[#3E4752] mb-1.5">
                        {t.involvedPage.donateSection.frequencyLabel}
                      </span>
                      <div className="inline-flex p-1 rounded-xl bg-[#E4EBF0] border border-[#123842]/12">
                        {(['one-time', 'monthly'] as const).map((freq) => {
                          const active = frequency === freq;
                          return (
                            <button
                              key={freq}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setFrequency(freq)}
                              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#123842] text-white'
                                  : 'text-[#1A1A1A] hover:bg-white/70'
                              }`}
                            >
                              {freq === 'monthly'
                                ? t.involvedPage.donateSection.monthly
                                : t.involvedPage.donateSection.oneTime}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="donate-currency"
                        className="block text-xs font-bold text-[#3E4752] mb-1.5"
                      >
                        {t.involvedPage.donateSection.currencyLabel}
                      </label>
                      <select
                        id="donate-currency"
                        value={currency}
                        onChange={(e) => {
                          setCurrency(e.target.value as CurrencyCode);
                          setCustomAmount('');
                        }}
                        className="min-h-[44px] px-3 py-2 rounded-xl bg-[#E4EBF0] border border-[#123842]/15 font-bold text-sm text-[#1A1A1A]"
                      >
                        <option value="EUR">EUR (€)</option>
                        <option value="CZK">CZK (Kč)</option>
                        <option value="ILS">ILS (₪)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-bold text-[#1A1A1A] mb-2.5">
                      {t.involvedPage.donateSection.chooseTierLabel}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {tierAmounts.map((amt, idx) => {
                        const active = customAmount.trim() === '' && selectedTierIdx === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setSelectedTierIdx(idx);
                              setCustomAmount('');
                            }}
                            className={`min-h-[52px] px-3 py-2.5 rounded-xl border text-center font-display text-lg font-bold tabular-nums transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#F26B2B] text-[#1A1A1A] border-[#F26B2B] shadow-xs'
                                : 'bg-[#E4EBF0] text-[#1A1A1A] border-[#123842]/15 hover:bg-[#D7E0E7]'
                            }`}
                          >
                            {formatCurrencyLocale(amt, currency, lang)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-amount-input"
                      className="block text-xs font-bold text-[#3E4752] mb-1.5"
                    >
                      {t.involvedPage.donateSection.customAmountLabel} ({currency})
                    </label>
                    <input
                      id="custom-amount-input"
                      type="number"
                      min={5}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder={String(tierAmounts[selectedTierIdx])}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white text-[#1A1A1A] tabular-nums"
                    />
                  </div>

                  {/* Animated Gift Impact Preview */}
                  <div className="rounded-2xl bg-[#E4EBF0] border border-[#123842]/12 p-5 space-y-4">
                    <GiftTierIllustration
                      illustrationKey={activeTierCopy.illustrationKey}
                      altText={activeTierCopy.title}
                    />
                    <div>
                      <p className="text-xs font-bold text-[#123842]">
                        {t.involvedPage.donateSection.providesHeading}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#1A1A1A]">
                        {activeTierCopy.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#3E4752] leading-relaxed">
                        {activeTierCopy.provides}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Validated Demo Form */}
                <form
                  onSubmit={handleDonationSubmit}
                  noValidate
                  className="lg:col-span-6 space-y-4 bg-[#E4EBF0] rounded-2xl p-6 sm:p-7 border border-[#123842]/12"
                >
                  <p className="text-xs font-bold text-[#123842]">
                    {t.involvedPage.donateSection.demoNotice}
                  </p>

                  <div>
                    <label
                      htmlFor="donor-name"
                      className="block text-sm font-semibold text-[#1A1A1A] mb-1"
                    >
                      {t.involvedPage.donateSection.nameLabel}
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      aria-invalid={Boolean(donorErrors.fullName)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white text-[#1A1A1A]"
                    />
                    {donorErrors.fullName && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.donateSection.errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="donor-email"
                      className="block text-sm font-semibold text-[#1A1A1A] mb-1"
                    >
                      {t.involvedPage.donateSection.emailLabel}
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      aria-invalid={Boolean(donorErrors.email)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white text-[#1A1A1A]"
                    />
                    {donorErrors.email && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.donateSection.errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="donor-note"
                      className="block text-sm font-semibold text-[#1A1A1A] mb-1"
                    >
                      {t.involvedPage.donateSection.noteLabel}
                    </label>
                    <input
                      id="donor-note"
                      type="text"
                      value={donorNote}
                      onChange={(e) => setDonorNote(e.target.value)}
                      placeholder={t.involvedPage.donateSection.notePlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white text-[#1A1A1A]"
                    />
                  </div>

                  {donorErrors.amount && (
                    <p className="text-xs font-semibold text-[#9A3412]" role="alert">
                      {t.involvedPage.donateSection.errors.amount}
                    </p>
                  )}

                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={donorAck}
                        onChange={(e) => setDonorAck(e.target.checked)}
                        className="mt-1 w-5 h-5 accent-[#123842] shrink-0"
                      />
                      <span className="text-xs sm:text-sm text-[#3E4752] leading-relaxed">
                        {t.involvedPage.donateSection.ackLabel}
                      </span>
                    </label>
                    {donorErrors.agreedHonestyNote && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.donateSection.errors.ack}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-base transition-colors cursor-pointer shadow-xs"
                  >
                    {t.involvedPage.donateSection.submitBtn} ·{' '}
                    <span className="tabular-nums">
                      {Number.isFinite(activeAmount)
                        ? formatCurrencyLocale(Math.max(0, activeAmount), currency, lang)
                        : ''}
                    </span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PARTNER SECTION WITH DOCUMENTARY DEPOT PHOTOGRAPHY */}
      <section className="py-12 sm:py-16 bg-white border-y border-[#123842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.involvedPage.partnerSection.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.involvedPage.partnerSection.heading}
              </h2>
              <p className="mt-2.5 text-base text-[#3E4752]">
                {t.involvedPage.partnerSection.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.involvedPage.partnerSection.ways.map((way) => (
                <div
                  key={way.title}
                  className="rounded-2xl bg-[var(--canvas)] p-5 border border-[#123842]/12 space-y-1.5"
                >
                  <h3 className="font-display text-lg font-bold text-[#123842]">
                    {way.title}
                  </h3>
                  <p className="text-sm text-[#3E4752] leading-relaxed">{way.body}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-[#123842]/12 bg-[#123842]">
              <ResilientPhoto
                src={MEDIA_ASSETS.volunteerPack}
                alt={t.involvedPage.partnerSection.heading}
                fallbackBg="#123842"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[var(--canvas)] p-6 sm:p-8 border border-[#123842]/12">
              <h3 className="font-display text-2xl font-bold text-[#1A1A1A] mb-5">
                {t.involvedPage.partnerSection.formTitle}
              </h3>
              {partnerSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-white p-6 border border-[#123842]/25 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-[#123842]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h4 className="font-display text-xl font-bold">
                      {t.involvedPage.partnerSection.successTitle}
                    </h4>
                  </div>
                  <p className="text-sm text-[#3E4752]">
                    {t.involvedPage.partnerSection.successBody}
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePartnerSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="partner-company"
                      className="block text-sm font-semibold mb-1"
                    >
                      {t.involvedPage.partnerSection.companyLabel}
                    </label>
                    <input
                      id="partner-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    />
                    {partnerErrors.companyName && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.partnerSection.errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-contact"
                      className="block text-sm font-semibold mb-1"
                    >
                      {t.involvedPage.partnerSection.contactLabel}
                    </label>
                    <input
                      id="partner-contact"
                      type="text"
                      value={partnerContact}
                      onChange={(e) => setPartnerContact(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    />
                    {partnerErrors.contactName && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.partnerSection.errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="block text-sm font-semibold mb-1"
                    >
                      {t.involvedPage.partnerSection.emailLabel}
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      value={partnerEmail}
                      onChange={(e) => setPartnerEmail(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    />
                    {partnerErrors.email && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.partnerSection.errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-type"
                      className="block text-sm font-semibold mb-1"
                    >
                      {t.involvedPage.partnerSection.typeLabel}
                    </label>
                    <select
                      id="partner-type"
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    >
                      {t.involvedPage.partnerSection.typeOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {partnerErrors.partnershipType && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.partnerSection.errors.type}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-msg"
                      className="block text-sm font-semibold mb-1"
                    >
                      {t.involvedPage.partnerSection.messageLabel}
                    </label>
                    <textarea
                      id="partner-msg"
                      rows={2}
                      value={partnerMessage}
                      onChange={(e) => setPartnerMessage(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#123842] hover:bg-[#0B252C] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    {t.involvedPage.partnerSection.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* VOLUNTEER SECTION WITH PHOTO STRIP */}
      <section className="py-12 sm:py-16 bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.involvedPage.volunteerSection.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.involvedPage.volunteerSection.heading}
              </h2>
              <p className="mt-2.5 text-base text-[#3E4752]">
                {t.involvedPage.volunteerSection.intro}
              </p>
            </div>

            <div className="rounded-2xl bg-[#123842] text-white p-6 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#FFC857] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-bold">
                  {t.involvedPage.volunteerSection.safeguardingTitle}
                </h3>
                <p className="mt-1 text-sm text-[#EFF3F6]/90 leading-relaxed">
                  {t.involvedPage.volunteerSection.safeguardingBody}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#123842]/12 bg-[#123842]">
                <ResilientPhoto
                  src={MEDIA_ASSETS.studySupper}
                  alt={t.programs['learning-lanterns'].title}
                  fallbackBg="#123842"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#123842]/12 bg-[#123842]">
                <ResilientPhoto
                  src={MEDIA_ASSETS.holidayTable}
                  alt={t.programs['holiday-of-hope'].title}
                  fallbackBg="#123842"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                {t.involvedPage.volunteerSection.rolesHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.volunteerRoles.map((role) => (
                  <div
                    key={role.id}
                    className="rounded-2xl bg-white p-5 border border-[#123842]/12 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-[#123842]">
                      {role.countryName} · {role.city}
                    </p>
                    <h4 className="font-display text-lg font-bold text-[#1A1A1A]">
                      {role.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#3E4752]">{role.commitment}</p>
                    <p className="text-sm text-[#3E4752] leading-relaxed">{role.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Volunteer Application Form */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#123842]/12 shadow-xs">
              <h3 className="font-display text-2xl font-bold text-[#1A1A1A] mb-5">
                {t.involvedPage.volunteerSection.formTitle}
              </h3>

              {volSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-[#E4EBF0] p-6 border border-[#123842]/25 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-[#123842]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h4 className="font-display text-xl font-bold">
                      {t.involvedPage.volunteerSection.successTitle}
                    </h4>
                  </div>
                  <p className="text-sm text-[#3E4752]">
                    {t.involvedPage.volunteerSection.successBody}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="vol-name" className="block text-sm font-semibold mb-1">
                      {t.involvedPage.volunteerSection.nameLabel}
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    />
                    {volErrors.fullName && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.volunteerSection.errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vol-email" className="block text-sm font-semibold mb-1">
                      {t.involvedPage.volunteerSection.emailLabel}
                    </label>
                    <input
                      id="vol-email"
                      type="email"
                      value={volEmail}
                      onChange={(e) => setVolEmail(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    />
                    {volErrors.email && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.volunteerSection.errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vol-country" className="block text-sm font-semibold mb-1">
                      {t.involvedPage.volunteerSection.countryLabel}
                    </label>
                    <select
                      id="vol-country"
                      value={volCountry}
                      onChange={(e) => {
                        setVolCountry(e.target.value as '' | 'cz' | 'il');
                        setVolRole('');
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    >
                      {t.involvedPage.volunteerSection.countryOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {volErrors.country && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.volunteerSection.errors.country}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vol-role" className="block text-sm font-semibold mb-1">
                      {t.involvedPage.volunteerSection.roleLabel}
                    </label>
                    <select
                      id="vol-role"
                      value={volRole}
                      onChange={(e) => setVolRole(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#123842]/20 bg-white"
                    >
                      <option value="">{t.involvedPage.volunteerSection.roleLabel}</option>
                      {filteredRoles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title} ({r.city})
                        </option>
                      ))}
                    </select>
                    {volErrors.role && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.volunteerSection.errors.role}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={volConsent}
                        onChange={(e) => setVolConsent(e.target.checked)}
                        className="mt-1 w-5 h-5 accent-[#123842] shrink-0"
                      />
                      <span className="text-xs sm:text-sm text-[#3E4752] leading-relaxed">
                        {t.involvedPage.volunteerSection.consentLabel}
                      </span>
                    </label>
                    {volErrors.safeguardingConsent && (
                      <p className="mt-1 text-xs font-semibold text-[#9A3412]" role="alert">
                        {t.involvedPage.volunteerSection.errors.consent}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#F26B2B] hover:bg-[#DF5C1F] text-[#1A1A1A] font-bold text-sm transition-colors cursor-pointer"
                  >
                    {t.involvedPage.volunteerSection.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OFFICES BY CITY/DISTRICT + FULL FAQ */}
      <section className="py-14 sm:py-16 bg-white border-t border-[#123842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="max-w-2xl mb-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
                {t.involvedPage.officesSection.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                {t.involvedPage.officesSection.heading}
              </h2>
              <p className="mt-2 text-base text-[#3E4752]">
                {t.involvedPage.officesSection.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#123842]">
                  {t.involvedPage.officesSection.czLabel}
                </h3>
                <div className="space-y-3">
                  {czOffices.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl bg-[var(--canvas)] p-5 border border-[#123842]/12 flex items-start gap-3"
                    >
                      <MapPin className="w-5 h-5 text-[#F26B2B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="text-sm">
                        <p className="font-bold text-[#1A1A1A]">{o.district}</p>
                        <p className="text-[#3E4752]">{o.hours}</p>
                        <p className="text-[#123842] font-medium mt-0.5">{o.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#123842]">
                  {t.involvedPage.officesSection.ilLabel}
                </h3>
                <div className="space-y-3">
                  {ilOffices.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl bg-[var(--canvas)] p-5 border border-[#123842]/12 flex items-start gap-3"
                    >
                      <MapPin className="w-5 h-5 text-[#F26B2B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="text-sm">
                        <p className="font-bold text-[#1A1A1A]">{o.district}</p>
                        <p className="text-[#3E4752]">{o.hours}</p>
                        <p className="text-[#123842] font-medium mt-0.5">{o.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div id="faq-section" className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#123842]">
              {t.involvedPage.faqSection.eyebrow}
            </p>
            <h2 className="mt-2 mb-6 font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {t.involvedPage.faqSection.heading}
            </h2>
            <FaqAccordion items={t.fullFaqs} idPrefix="full-faq" />
          </div>
        </div>
      </section>
    </div>
  );
}
