import React, { useState } from 'react';
import type { ProgramId } from '../types/ngo';

export const MEDIA_ASSETS = {
  lanternHands: '/src/assets/images/hero_lantern_hands_1796092495071.jpg',
  winterCoats: '/src/assets/images/hero_winter_coats_bags_1796092495975.jpg',
  studySupper: '/src/assets/images/hero_study_supper_1796092497671.jpg',
  posterMeal: '/src/assets/images/poster_child_meal_duotone_1796092497254.jpg',
  storyBrno: '/src/assets/images/story_brno_study_1796092497317.jpg',
  storyBeersheba: '/src/assets/images/story_beersheba_art_1796092497361.jpg',
  heroCenterpiece: '/src/assets/images/hero_bridge_centerpiece_1796093001006.jpg',
  hubPrague: '/src/assets/images/hub_prague_winter_1796093000900.jpg',
  hubTelAviv: '/src/assets/images/hub_telaviv_playroom_1796093001907.jpg',
  progFamilyPathways: '/src/assets/images/prog_family_pathways_1796093001749.jpg',
  volunteerPack: '/src/assets/images/volunteer_community_pack_1796093001651.jpg',
  holidayTable: '/src/assets/images/holiday_hope_table_1796093001763.jpg',
} as const;

export const PROGRAM_PHOTO_MAP: Record<ProgramId, string> = {
  'warm-winters': MEDIA_ASSETS.winterCoats,
  'learning-lanterns': MEDIA_ASSETS.studySupper,
  'safe-corners': MEDIA_ASSETS.storyBeersheba,
  'family-pathways': MEDIA_ASSETS.progFamilyPathways,
  'holiday-of-hope': MEDIA_ASSETS.holidayTable,
};

export function ResilientPhoto({
  src,
  alt,
  className = '',
  eager = false,
  fallbackBg = '#123842',
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackBg?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{ backgroundColor: fallbackBg }}
        className={`w-full h-full flex items-center justify-center p-4 text-center text-xs font-medium text-[#EFF3F6] ${className}`}
      >
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function LanternMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="#123842" />
      <path
        d="M11 26C13.5 22 22.5 22 25 26"
        stroke="#FFC857"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18 7V10M14 11H22L23.5 19.5C23.7 20.6 22.8 21.5 21.7 21.5H14.3C13.2 21.5 12.3 20.6 12.5 19.5L14 11Z"
        stroke="#EFF3F6"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="16" r="2.6" fill="#FFC857" />
    </svg>
  );
}

export function HeroBridgeArc({
  pragueLabel,
  telAvivLabel,
  caption,
  reduceMotion,
}: {
  pragueLabel: string;
  telAvivLabel: string;
  caption: string;
  reduceMotion: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-[#123842]/12 px-5 py-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-bold text-[#123842] mb-1.5">
        <span>{pragueLabel}</span>
        <span className="text-[#3E4752] font-medium">{caption}</span>
        <span>{telAvivLabel}</span>
      </div>
      <svg
        viewBox="0 0 880 62"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={caption}
      >
        <defs>
          <linearGradient id="bridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#123842" />
            <stop offset="50%" stopColor="#F26B2B" />
            <stop offset="100%" stopColor="#123842" />
          </linearGradient>
          <radialGradient id="lanternHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFC857" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#FFC857" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFC857" stopOpacity="0" />
          </radialGradient>
        </defs>

        <line
          x1="28"
          y1="48"
          x2="852"
          y2="48"
          stroke="#123842"
          strokeOpacity="0.16"
          strokeDasharray="4 6"
          strokeWidth="1.5"
        />

        <path
          id="bridge-arc-path"
          d="M 28 48 Q 440 -6 852 48"
          fill="none"
          stroke="url(#bridgeGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          className={reduceMotion ? '' : 'animate-bridge-arc'}
        />

        <circle cx="28" cy="48" r="6" fill="#123842" />
        <circle cx="28" cy="48" r="2.6" fill="#FFC857" />
        <circle cx="852" cy="48" r="6" fill="#123842" />
        <circle cx="852" cy="48" r="2.6" fill="#FFC857" />

        {reduceMotion ? (
          <g transform="translate(440, 21)">
            <circle r="16" fill="url(#lanternHalo)" />
            <rect
              x="-5.5"
              y="-7"
              width="11"
              height="14"
              rx="3"
              fill="#123842"
              stroke="#FFC857"
              strokeWidth="1.5"
            />
            <circle cx="0" cy="-0.5" r="2.8" fill="#FFC857" />
          </g>
        ) : (
          <g>
            <circle r="16" fill="url(#lanternHalo)">
              <animateMotion dur="7s" repeatCount="indefinite" path="M 28 48 Q 440 -6 852 48" />
            </circle>
            <g>
              <animateMotion dur="7s" repeatCount="indefinite" path="M 28 48 Q 440 -6 852 48" />
              <rect
                x="-5.5"
                y="-7"
                width="11"
                height="14"
                rx="3"
                fill="#123842"
                stroke="#FFC857"
                strokeWidth="1.5"
              />
              <circle cx="0" cy="-0.5" r="2.8" fill="#FFC857" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

export function HeroDocumentaryMosaic({
  leadAlt,
  brandLabel,
  pragueLabel,
  telAvivLabel,
}: {
  leadAlt: string;
  brandLabel: string;
  pragueLabel: string;
  telAvivLabel: string;
}) {
  return (
    <div className="space-y-3">
      {/* Main Lead Documentary Photograph */}
      <figure className="relative rounded-2xl overflow-hidden shadow-md border border-[#123842]/12 bg-[#123842] aspect-[16/9]">
        <ResilientPhoto
          src={MEDIA_ASSETS.heroCenterpiece}
          alt={leadAlt}
          eager
          fallbackBg="#123842"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <figcaption className="absolute bottom-3 inset-x-4 flex items-center justify-between gap-2 text-xs font-medium text-white">
          <span>{brandLabel}</span>
          <span className="text-[#FFC857] tabular-nums">2025–2026</span>
        </figcaption>
      </figure>

      {/* Two Paired Country Documentary Tiles */}
      <div className="grid grid-cols-2 gap-3">
        <figure className="relative rounded-2xl overflow-hidden shadow-sm border border-[#123842]/12 bg-[#123842] aspect-[16/9]">
          <ResilientPhoto
            src={MEDIA_ASSETS.hubPrague}
            alt={pragueLabel}
            eager
            fallbackBg="#123842"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <figcaption className="absolute bottom-2.5 inset-x-3 text-xs font-semibold text-white truncate">
            {pragueLabel}
          </figcaption>
        </figure>

        <figure className="relative rounded-2xl overflow-hidden shadow-sm border border-[#123842]/12 bg-[#255763] aspect-[16/9]">
          <ResilientPhoto
            src={MEDIA_ASSETS.hubTelAviv}
            alt={telAvivLabel}
            eager
            fallbackBg="#255763"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <figcaption className="absolute bottom-2.5 inset-x-3 text-xs font-semibold text-white truncate">
            {telAvivLabel}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export function WaveDivider({
  fillColor,
  bgColor = 'transparent',
  flip = false,
}: {
  fillColor: string;
  bgColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''}`}
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-14 block">
        <path
          d="M0,32 C240,72 480,0 720,34 C960,68 1200,12 1440,38 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

export function PosterDuotoneIllustration({ altText }: { altText: string }) {
  return (
    <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
      <div
        className="absolute inset-0 rounded-full bg-[#F26B2B] shadow-xl"
        aria-hidden="true"
      />
      <div
        className="absolute -inset-2 rounded-full border-4 border-[#FFC857]/40 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative w-[88%] h-[88%] rounded-full overflow-hidden border-4 border-[#1A1A1A] bg-[#2B0F06]">
        <ResilientPhoto
          src={MEDIA_ASSETS.posterMeal}
          alt={altText}
          fallbackBg="#2B0F06"
          className="w-full h-full object-cover grayscale contrast-125"
        />
      </div>
    </div>
  );
}

export function StoryScribblePortrait({
  variant,
  altText,
}: {
  variant: 'cz' | 'il';
  altText: string;
}) {
  const src = variant === 'cz' ? MEDIA_ASSETS.storyBrno : MEDIA_ASSETS.storyBeersheba;

  return (
    <div className="relative w-full max-w-[260px] mx-auto aspect-square flex items-center justify-center">
      <svg
        viewBox="0 0 260 260"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M42,118 C28,72 78,28 134,34 C190,40 232,78 222,136 C214,186 184,228 126,226 C72,224 54,162 42,118 Z"
          fill={variant === 'cz' ? '#F26B2B' : '#FFC857'}
          fillOpacity="0.9"
        />
        <path
          d="M34,132 C22,94 64,46 118,40 C172,34 218,64 226,118"
          fill="none"
          stroke={variant === 'cz' ? '#FFC857' : '#F26B2B'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="18 10"
        />
      </svg>

      <div className="relative w-[72%] h-[72%] rounded-full overflow-hidden border-4 border-[#EFF3F6] shadow-md bg-[#123842]">
        <ResilientPhoto
          src={src}
          alt={altText}
          fallbackBg="#123842"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export function GiftTierIllustration({
  illustrationKey,
  altText,
}: {
  illustrationKey: 'kit' | 'counselling' | 'coat' | 'family-table';
  altText: string;
}) {
  const srcMap: Record<'kit' | 'counselling' | 'coat' | 'family-table', string> = {
    kit: MEDIA_ASSETS.studySupper,
    counselling: MEDIA_ASSETS.hubTelAviv,
    coat: MEDIA_ASSETS.winterCoats,
    'family-table': MEDIA_ASSETS.holidayTable,
  };

  return (
    <div className="w-full h-52 rounded-2xl bg-[#123842] overflow-hidden relative border border-[#123842]/12">
      <ResilientPhoto
        src={srcMap[illustrationKey]}
        alt={altText}
        fallbackBg="#123842"
        className="w-full h-full object-cover transition-transform duration-300"
      />
    </div>
  );
}

export function ScrollLanternTracker({
  progress,
  reduceMotion,
}: {
  progress: number;
  reduceMotion: boolean;
}) {
  if (reduceMotion) return null;
  const clamped = Math.max(0, Math.min(1, progress));
  const topPercent = 18 + clamped * 64;

  return (
    <div
      className="hidden xl:flex fixed end-5 top-0 bottom-0 z-20 pointer-events-none flex-col items-center"
      aria-hidden="true"
    >
      <div className="mt-28 mb-16 w-px flex-1 bg-[#123842]/15 relative">
        <div
          className="absolute -start-3 w-6 h-8 flex items-center justify-center transition-transform duration-150 ease-out"
          style={{ top: `${topPercent}%` }}
        >
          <div className="w-6 h-6 rounded-full bg-[#FFC857]/35 blur-[2px] absolute" />
          <svg viewBox="0 0 24 28" className="w-5 h-6 relative drop-shadow-sm">
            <rect
              x="5"
              y="6"
              width="14"
              height="16"
              rx="3"
              fill="#123842"
              stroke="#FFC857"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="14" r="3" fill="#FFC857" />
          </svg>
        </div>
      </div>
    </div>
  );
}
