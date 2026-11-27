"use client";

import React, { useState } from "react";
import { allFaqs, faqCategories } from "@/config/faqs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqFilterView() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = ["All", ...faqCategories];

  const filtered =
    activeCategory === "All"
      ? allFaqs
      : allFaqs.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ Categories">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                active
                  ? "border-orange bg-orange text-charcoal font-bold"
                  : "border-olive/25 bg-ivory text-olive hover:border-orange"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <FaqAccordion items={filtered} theme="light" />
    </div>
  );
}
