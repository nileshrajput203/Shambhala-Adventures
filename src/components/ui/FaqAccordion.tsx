"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface AccordionEntry {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({
  items,
  theme = "dark",
}: {
  items: AccordionEntry[];
  theme?: "dark" | "light";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const borderClass = theme === "light" ? "border-olive/20" : "border-sand/20";
  const textClass = theme === "light" ? "text-charcoal" : "text-ivory";
  const mutedClass = theme === "light" ? "text-olive/80" : "text-ivory/75";

  return (
    <div className={`divide-y ${borderClass} border-y`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id ?? item.question} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
            >
              <div>
                {item.category && (
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-orange">
                    {item.category}
                  </span>
                )}
                <span className={`text-base font-semibold sm:text-lg ${textClass}`}>
                  {item.question}
                </span>
              </div>
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border ${
                  isOpen
                    ? "border-orange bg-orange text-charcoal"
                    : `${borderClass} ${textClass}`
                } transition-colors`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <div className={`mt-3 pr-10 text-sm leading-relaxed sm:text-base ${mutedClass}`}>
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
