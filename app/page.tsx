

"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./components/SectionHeading";
import ProductCard from "./components/ProductCard";
import FeatureCard from "./components/FeatureCard";
import TestimonialCard from "./components/TestimonialCard";
import FAQItem from "./components/FAQItem";

const products = [
  {
    name: "Himsagar",
    price: "₹299 / kg",
    description: "Sweet, silky texture with the finest farm-fresh ripeness for an unforgettable bite.",
    image:
      "https://images.unsplash.com/photo-1629411061568-849efd218b7c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Langra",
    price: "₹259 / kg",
    description: "Velvety flesh and rich aroma sourced from premium orchards and organic care.",
    image:
      "https://images.unsplash.com/photo-1542444459-db448f0f947f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Fazli",
    price: "₹279 / kg",
    description: "Large, juicy mango with a bright fruity flavor and elegant tropical sweetness.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Amrapali",
    price: "₹319 / kg",
    description: "Smooth, fragrant mango with an indulgent taste, perfected by organic farming.",
    image:
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=900&q=80",
  },
];

const features = [
  {
    title: "Farm Fresh",
    description: "Handpicked daily from trusted orchards for premium texture and ripeness.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 21c2-4 5-5 6-5s4 1 6 5" />
        <path d="M12 12.5c2-2 3-5 3-8" />
        <path d="M12 12.5c-2-2-3-5-3-8" />
      </svg>
    ),
  },
  {
    title: "Fast Delivery",
    description: "Quick doorstep delivery with care for fruits that arrive ready to enjoy.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 12h14" />
        <path d="M3 7h10" />
        <path d="M5 17h12" />
        <path d="M18 17l3-3 3 3" />
      </svg>
    ),
  },
  {
    title: "Organic",
    description: "No pesticides, no chemicals — just pure natural mangoes from grown soil.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3c-3.25 1-5 4-5 7.5C7 16 12 21 12 21s5-5 5-10.5C17 7 15.25 4 12 3z" />
      </svg>
    ),
  },
  {
    title: "Premium Quality",
    description: "Curated selections, elegant packaging, and unmatched taste for every order.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L15 8l6 1.5-4.5 4L17 22l-5-2.5L7 22l1.5-8.5L4 9.5 10 8l2-6z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    name: "Sara Patel",
    role: "Chef & Food Creator",
    quote: "The texture and flavor are exquisite — it truly feels like a luxury mango experience.",
  },
  {
    name: "Rohan Mehta",
    role: "Happy Customer",
    quote: "Fast delivery and the fruit arrived perfect. The premium feel is real."
  },
  {
    name: "Ananya Das",
    role: "Organic Lifestyle Enthusiast",
    quote: "The sweet aroma, the freshness, and the beautiful packaging make every order special.",
  },
];

const faqItems = [
  {
    question: "How soon can I get my mangoes delivered?",
    answer: "Orders are packed within 24 hours and delivered across major cities within 2-3 days.",
  },
  {
    question: "Do you offer organic certification?",
    answer: "Our mangoes are grown without pesticides and follow natural organic practices from farm to table.",
  },
  {
    question: "Can I customize my mango selection?",
    answer: "Yes — choose your favorite mango varieties in the order notes and we’ll curate a premium box.",
  },
  {
    question: "What packaging do you use?",
    answer: "We use cushioned, eco-friendly packaging to protect fruit and preserve premium texture.",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1535920527004-685ae97d7ed7?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600690139169-54b3e7f7205f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1611095973510-9b6e7f222a54?auto=format&fit=crop&w=900&q=80",
];

export default function Home() {
  const floatingMango = useMemo(
    () => ({ opacity: [0.8, 1, 0.8], y: [0, -18, 0], transition: { duration: 6, repeat: Infinity } }),
    []
  );

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(254,240,138,0.35),transparent_45%)]"></div>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-white/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
          <a href="#hero" className="inline-flex items-center gap-3 text-slate-900 font-semibold text-lg">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 shadow-sm shadow-amber-100/70">M</span>
            Mango Muse
          </a>
          <nav className="hidden gap-8 md:flex text-sm text-slate-600">
            <a href="#about" className="transition hover:text-slate-900">About</a>
            <a href="#products" className="transition hover:text-slate-900">Mangoes</a>
            <a href="#why" className="transition hover:text-slate-900">Why Us</a>
            <a href="#gallery" className="transition hover:text-slate-900">Gallery</a>
            <a href="#contact" className="transition hover:text-slate-900">Contact</a>
          </nav>
          <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition hover:bg-amber-600">Order Now</a>
        </div>
      </header>

      <section id="hero" className="relative overflow-hidden px-6 pb-24 pt-20 md:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-amber-200 bg-white/80 px-4 py-2 text-sm text-amber-800 shadow-sm shadow-amber-100/80 backdrop-blur-xl">
              Farm to table mangoes with premium freshness.
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
                Taste the magic of the most premium mangoes.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Discover organic mango varieties curated for rich sweetness, elegant texture, and modern luxury.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#products" className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-600">
                Order Now
              </a>
              <a href="#gallery" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/90 px-8 py-4 text-base font-semibold text-slate-700 transition hover:border-amber-300 hover:text-slate-900">
                Explore Gallery
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "100% Organic", value: "Yes" },
                { label: "Fast Delivery", value: "2-3 Days" },
                { label: "Premium Quality", value: "Guaranteed" },
                { label: "Fresh Harvest", value: "Daily" },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/80 bg-white/70 px-4 py-4 text-center shadow-sm shadow-slate-100/60 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{item.label}</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative isolate">
            <motion.div
              animate={floatingMango}
              className="absolute -left-10 top-12 h-40 w-40 rounded-full bg-amber-200/70 blur-2xl"
            />
            <motion.div
              animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.06, 1], y: [0, -16, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-10 top-24 h-28 w-28 rounded-full bg-emerald-100/75 blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[3rem] bg-white/85 shadow-2xl shadow-slate-200/60"
            >
              <img
                src="https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=950&q=80"
                alt="Premium mango display"
                className="h-[520px] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/30 via-slate-950/10 to-transparent p-8 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-amber-200">Organic selection</p>
                <h2 className="mt-3 text-3xl font-semibold">Luscious mangoes in every slice.</h2>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="About Mango Muse"
            title="Pure mango quality from farm to your table."
            description="We bring premium mangoes with beautiful aromas, unapologetic sweetness, and farm-fresh care. Every fruit is selected for its color, texture, and organic appeal."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="space-y-6 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-xl shadow-amber-100/40 backdrop-blur-xl">
              <p className="text-slate-700 leading-8">
                Our mangoes are grown in rich soil, nurtured by traditional farmers, and harvested only when they reach peak ripeness. That means every bite is vibrant, juicy, and naturally fragrant.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Ethically sourced from premium orchards",
                  "Zero pesticides, zero artificial ripeners",
                  "Picked, packed, and delivered with care",
                  "Designed for gifting or indulgent everyday moments",
                ].map((item) => (
                  <p key={item} className="rounded-3xl bg-emerald-50 p-4 text-slate-700 shadow-sm">
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/70 bg-amber-50/80 p-6 shadow-lg shadow-amber-100/40 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-amber-700">Organic Promise</p>
                <p className="mt-4 text-lg font-semibold text-slate-900">Natural growth, chemical-free.</p>
              </div>
              <div className="rounded-[2rem] border border-white/70 bg-slate-50/90 p-6 shadow-lg shadow-slate-100/60 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-emerald-700">Flavor Profile</p>
                <p className="mt-4 text-lg font-semibold text-slate-900">Rich, buttery, and perfectly sweet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Popular Mangoes"
            title="Explore our most-loved mango varieties."
            description="A premium range of mangoes curated for color, aroma, sweetness, and luxury fruit experiences."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Modern mango delivery with premium taste and care."
            description="We combine elegant presentation, nutritional goodness, and a seamless ordering experience to make mango season feel extraordinary."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="What our mango lovers are saying."
            description="Hand-picked feedback from happy customers who enjoy the freshness and premium quality of Mango Muse."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((review) => (
              <TestimonialCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Gallery"
            title="A beautiful harvest of mango moments."
            description="Premium fruit styling, bright summer tones, and the textures that make each mango feel luxurious."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((src, index) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`overflow-hidden rounded-[2rem] bg-white/80 shadow-xl shadow-slate-200/50 ${index === 1 ? "sm:col-span-2" : ""}`}
              >
                <img src={src} alt={`Mango gallery ${index + 1}`} className="h-[320px] w-full object-cover" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions about our mango experience."
            description="Transparent answers for freshness, delivery, and the premium quality you can expect from every order."
          />
          <div className="mt-12 grid gap-5 xl:grid-cols-2">
            {faqItems.map((item) => (
              <FAQItem key={item.question} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 pb-24 md:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Contact"
                title="Ready to enjoy mango season? Let’s connect."
                description="Reach out through WhatsApp, phone, or social channels and get premium mangoes delivered to your doorstep."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[2rem] border border-white/70 bg-slate-50/90 p-8 shadow-lg shadow-slate-100/60">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">WhatsApp</p>
                  <p className="mt-4 text-xl font-semibold text-slate-900">+91 98765 43210</p>
                </div>
                <div className="rounded-[2rem] border border-white/70 bg-amber-50/90 p-8 shadow-lg shadow-amber-100/40">
                  <p className="text-sm uppercase tracking-[0.28em] text-amber-700">Phone</p>
                  <p className="mt-4 text-xl font-semibold text-slate-900">+91 91234 56789</p>
                </div>
              </div>
              <div className="space-y-4 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-xl shadow-slate-200/50 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Delivery Areas</p>
                <p className="text-slate-700 leading-7">
                  Mumbai, Delhi NCR, Bangalore, Chennai, Hyderabad, Kolkata, Pune, Ahmedabad, and major metro cities across India.
                </p>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  <span>Facebook Page</span>
                </a>
              </div>
            </div>
            <div className="rounded-[3rem] bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_32%)] p-8 shadow-2xl shadow-amber-100/40">
              <div className="rounded-[2.5rem] border border-white/70 bg-slate-950/95 p-8 text-white shadow-xl shadow-slate-950/40">
                <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Order assistance</p>
                <h2 className="mt-4 text-3xl font-semibold">Send us a message on WhatsApp</h2>
                <p className="mt-4 text-slate-300 leading-7">
                  Ask about seasonal boxes, gift bundles, or premium mango selections. Our team responds quickly to help you choose the perfect fruit box.
                </p>
                <div className="mt-8 space-y-4">
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="block rounded-full bg-emerald-500 px-6 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600">
                    Chat on WhatsApp
                  </a>
                  <p className="text-sm text-slate-300">Available Monday to Saturday, 9am–8pm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white/85 px-6 py-10 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold text-slate-900">Mango Muse</p>
              <p className="mt-3 max-w-xl text-sm text-slate-600">
                Crafted for mango lovers who value premium flavor, organic quality, and refined presentation.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Home", href: "#hero" },
                { label: "Products", href: "#products" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a key={link.label} href={link.href} className="text-sm text-slate-600 transition hover:text-slate-900">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-slate-200/80 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Mango Muse. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {[
                { name: "Instagram", href: "https://www.instagram.com" },
                { name: "Facebook", href: "https://www.facebook.com" },
                { name: "Twitter", href: "https://www.twitter.com" },
              ].map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-slate-900">
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
