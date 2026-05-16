import { motion } from "framer-motion";
import type { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
};

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group bg-white/80 backdrop-blur-xl border border-white/70 shadow-lg shadow-emerald-100/50 rounded-3xl p-6"
    >
      <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-amber-100 text-amber-700 mb-5">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </motion.div>
  );
}
