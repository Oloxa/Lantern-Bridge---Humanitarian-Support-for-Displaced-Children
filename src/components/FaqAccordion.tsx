import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../i18n/types';

export function FaqAccordion({
  items,
  idPrefix = 'faq',
}: {
  items: FaqItem[];
  idPrefix?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#1A1A1A]/12 border-y border-[#1A1A1A]/12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `${idPrefix}-btn-${item.id}`;
        const panelId = `${idPrefix}-panel-${item.id}`;
        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full min-h-[52px] py-4 px-2 flex items-center justify-between gap-4 text-start font-display text-lg sm:text-xl font-bold text-[#1A1A1A] hover:text-[#123842] transition-colors cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#123842] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-2 pb-5 pt-1 text-[#3E4752] leading-relaxed max-w-3xl"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
