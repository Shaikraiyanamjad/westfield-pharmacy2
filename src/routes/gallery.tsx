import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";
const g1 = "/images/g1.jpg";
const g2 = "/images/g2.jpg";
const g3 = "/images/g3.jpg";
const g4 = "/images/g4.jpg";
const g5 = "/images/g5.jpg";
const g6 = "/images/g6.jpg";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageMeta({
      title: "Gallery",
      description:
        "Take a look inside Westfield Pharmacy — our store, products, vaccination area, and friendly staff in Westfield, Indiana.",
      path: "/gallery",
    }),
  component: GalleryPage,
});

const items = [
  { src: g1, cat: "Products", title: "Prescription Counter" },
  { src: g2, cat: "Store", title: "Storefront" },
  { src: g3, cat: "Vaccination", title: "Immunization Suite" },
  { src: g4, cat: "Delivery", title: "Free Local Delivery" },
  { src: g5, cat: "Products", title: "Supplements & Vitamins" },
  { src: g6, cat: "Consultation", title: "Patient Counseling" },
  { src: g1, cat: "Services", title: "Medication Prep" },
  { src: g2, cat: "Store", title: "Outside the Pharmacy" },
];

const cats = ["All", "Store", "Products", "Services", "Consultation", "Vaccination", "Delivery"];

function GalleryPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  return (
    <PageShell>
      <PageHero
        eyebrow="Gallery"
        title="Inside Westfield Pharmacy"
        subtitle="A look at our store, services, and the team who cares for our community."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                active === c
                  ? "bg-gradient-primary text-primary-foreground shadow-card"
                  : "bg-soft text-foreground/70 hover:bg-soft hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4">
          {filtered.map((item, i) => (
            <motion.button
              layout
              key={`${item.title}-${i}`}
              onClick={() => setLightbox(item.src)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-card"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="text-left text-primary-foreground">
                  <div className="text-xs uppercase tracking-wider text-accent-light">
                    {item.cat}
                  </div>
                  <div className="font-display text-base font-semibold">{item.title}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-primary-dark/90 p-4 backdrop-blur"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={lightbox}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-elegant"
              alt="Gallery image"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
