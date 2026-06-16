'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { AccordionItem } from '@/types/game';

interface AccordionProps {
  items: readonly AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

interface AccordionPanelProps {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: (id: string) => void;
  index: number;
}

const AccordionPanel = ({
  item,
  isOpen,
  onToggle,
  index,
}: AccordionPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm"
    >
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${item.id}`}
        id={`accordion-trigger-${item.id}`}
        className="w-full flex items-center justify-between px-7 py-6 text-left gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] focus-visible:ring-inset rounded-2xl"
      >
        <span className="font-semibold text-[#0F172A] text-base leading-snug group-hover:text-[#004AAD] transition-colors duration-200">
          {item.question}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#004AAD] group-hover:bg-[#004AAD] group-hover:border-[#004AAD] group-hover:text-white transition-colors duration-200"
          aria-hidden="true"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 1v10M1 6h10"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`accordion-content-${item.id}`}
            role="region"
            aria-labelledby={`accordion-trigger-${item.id}`}
            key={`content-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-7 pb-6 pt-0">
              <div className="h-px bg-slate-100 mb-5" aria-hidden="true" />
              <p className="text-slate-600 leading-relaxed text-base">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const Accordion = ({
  items,
  allowMultiple = false,
  className = '',
}: AccordionProps) => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div
      className={`flex flex-col gap-3 ${className}`}
      role="list"
      aria-label="Frequently asked questions"
    >
      {items.map((item, index) => (
        <div key={item.id} role="listitem">
          <AccordionPanel
            item={item}
            isOpen={openIds.includes(item.id)}
            onToggle={handleToggle}
            index={index}
          />
        </div>
      ))}
    </div>
  );
};
