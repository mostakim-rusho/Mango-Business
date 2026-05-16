"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type FAQItemProps = {
  question: string;
  answer: string;
};

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/70 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        <span className="text-left text-base font-semibold text-slate-900">{question}</span>
        <span className="text-2xl text-amber-500">{open ? "−" : "+"}</span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="px-6 pb-6 text-slate-600 leading-7"
          >
            {answer}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
