import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FAQItem } from "../data/faqs";

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenId?: string;
}

export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-[#E5DCD5] border-t border-b border-[#E5DCD5]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#382333]"
            >
              <span className="font-display text-lg md:text-xl text-[#29252A] group-hover:text-[#382333] transition-colors leading-snug">
                {item.question}
              </span>
              <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-[#E5DCD5] text-[#382333] group-hover:border-[#382333] transition-colors">
                {isOpen ? (
                  <Minus className="w-4 h-4" strokeWidth={1.75} />
                ) : (
                  <Plus className="w-4 h-4" strokeWidth={1.75} />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 md:pr-14 text-[15px] leading-relaxed text-[#665D63] max-w-[68ch]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
