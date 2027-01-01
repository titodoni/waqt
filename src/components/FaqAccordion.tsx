"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqAccordionProps {
  items: { q: string; a: string }[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-start transition hover:text-[var(--accent)]"
            >
              <span className="text-sm font-semibold text-[var(--text)] sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[var(--accent)]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-4 pe-8 text-sm leading-relaxed text-[var(--text-muted)] animate-fade-up">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
