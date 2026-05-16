import { motion } from "framer-motion";

type Product = {
  name: string;
  price: string;
  description: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group bg-white/85 backdrop-blur-xl border border-white/70 shadow-lg shadow-amber-100/50 rounded-[2rem] overflow-hidden"
    >
      <div className="relative overflow-hidden h-72">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-slate-900">{product.name}</h3>
          <span className="text-amber-600 font-semibold">{product.price}</span>
        </div>
        <p className="text-sm text-slate-600 leading-6">{product.description}</p>
        <button className="inline-flex items-center justify-center rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-600 w-full">
          Order Now
        </button>
      </div>
    </motion.article>
  );
}
