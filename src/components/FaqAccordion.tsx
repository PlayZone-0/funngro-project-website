import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/funngroData';

interface FaqAccordionProps {
  items: FaqItem[];
  heading: string;
  subheading: string;
}

export function FaqAccordion({ items, heading, subheading }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 border-t border-[#0B1215]/10 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-sm font-medium text-[#047857] mb-2">Frequently Asked Questions</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
            {heading}
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">{subheading}</p>
        </div>

        <div className="divide-y divide-[#0B1215]/10 border-y border-[#0B1215]/10">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left min-h-[44px] cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-display font-semibold text-[#0B1215] group-hover:text-[#047857] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#047857]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
