import { motion } from "framer-motion";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
};

export default function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="bg-white/85 backdrop-blur-xl border border-white/70 shadow-xl shadow-slate-200/60 rounded-[2rem] p-7"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 font-semibold shadow-sm">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
      </div>
      <p className="text-slate-600 leading-7">“{quote}”</p>
    </motion.div>
  );
}
