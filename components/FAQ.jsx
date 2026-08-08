"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/content";

function FAQItem({ faq, isOpen, onToggle, id }) {
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="w-full flex items-center justify-between gap-4 py-5 text-left"
        >
          <span className="font-display text-base sm:text-lg text-ink">
            {faq.q}
          </span>
          <ChevronDown
            size={20}
            className={`shrink-0 text-navy-600 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm text-slate leading-relaxed pr-8">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-4">
          FAQ
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-[1.15]">
          Before you talk to sales, read this.
        </h2>

        <div className="mt-10">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={faq.q}
              id={`faq-${i}`}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
