import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Phone,
  FileText,
  Truck,
  Syringe,
  Pill,
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  Clock,
  MapPin,
  Star,
  ArrowRight,
  Check,
  Sparkles,
  Activity,
  Package,
  Users,
  Award,
  ClipboardList,
  Briefcase,
} from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";
const heroImg = "/images/home-cover.jpg";
const g1 = "/images/g1.jpg";
const g2 = "/images/g2.jpg";
const g3 = "/images/g3.jpg";
const g4 = "/images/g4.jpg";
const g5 = "/images/g5.jpg";
const g6 = "/images/g6.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta({
      title: "Trusted Community Pharmacy in Westfield, IN",
      description:
        "Westfield Pharmacy offers prescription services, immunizations, free local delivery, and expert pharmacist consultations in Westfield, Indiana. Call 201-368-3333.",
      path: "/",
    }),
  component: Home,
});

const services = [
  {
    icon: Pill,
    title: "Prescription Medication",
    desc: "Fast, accurate filling with personal attention.",
  },
  { icon: Syringe, title: "Immunizations", desc: "Flu, COVID, travel, and adult vaccines." },
  { icon: HeartPulse, title: "OTC Medications", desc: "Trusted over-the-counter remedies." },
  { icon: Activity, title: "Diabetic Supplies", desc: "Meters, strips, and complete care kits." },
  { icon: Package, title: "DME Equipment", desc: "Durable medical equipment for home use." },
  { icon: Sparkles, title: "Supplements & Vitamins", desc: "Premium wellness brands you trust." },
  { icon: Truck, title: "Free Local Delivery", desc: "Same-day delivery to your door." },
  { icon: FileText, title: "E-Prescribing", desc: "Seamless digital prescription handling." },
  { icon: ClipboardList, title: "Patient Counseling", desc: "Clear guidance on every medication." },
  { icon: Stethoscope, title: "Pharmacist Consultation", desc: "One-on-one expert support." },
  { icon: ShieldCheck, title: "Medical Supplies", desc: "Surgical and clinical-grade items." },
  { icon: Briefcase, title: "Corporate Supplies", desc: "Office and workplace wellness orders." },
];

const stats = [
  { value: "10,000+", label: "Prescriptions Filled" },
  { value: "98%", label: "Patient Satisfaction" },
  { value: "15+", label: "Healthcare Services" },
  { value: "24/7", label: "Online Refill Access" },
];

const testimonials = [
  {
    name: "Sarah M.",
    text: "The team at Westfield Pharmacy treats us like family. They remember our names and always go the extra mile.",
    role: "Patient since 2019",
  },
  {
    name: "James K.",
    text: "Free delivery is a lifesaver for my elderly mom. They even call to remind her about refills.",
    role: "Caregiver",
  },
  {
    name: "Dr. Patel",
    text: "I refer all my patients here. Their counseling is thorough and the staff truly cares about outcomes.",
    role: "Local physician",
  },
  {
    name: "Linda R.",
    text: "I switched from a chain pharmacy and won't go back. The personal service is unmatched.",
    role: "Patient since 2022",
  },
  {
    name: "Mike T.",
    text: "Got my flu shot in minutes. Friendly, professional, and no waiting.",
    role: "Immunization patient",
  },
];

const insurers = [
  "BlueCross",
  "Aetna",
  "Cigna",
  "UnitedHealth",
  "Humana",
  "Medicare",
  "Medicaid",
  "Anthem",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Home() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute -top-32 left-1/2 h-[600px] w-[1100px] -translate-x-1/2 bg-gradient-glow opacity-60" />
        <div className="absolute right-10 top-32 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-card backdrop-blur">
              <MapPin className="h-3.5 w-3.5" /> Westfield, Indiana
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Your Trusted <span className="text-gradient">Community Pharmacy</span> in Westfield
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
              Personalized care, fast prescription services, expert pharmacist consultations,
              immunizations, and free local delivery — all under one roof.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/refills"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.03]"
              >
                Refill Prescription{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:2013683333"
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-7 py-3.5 text-sm font-semibold text-primary backdrop-blur transition-colors hover:bg-white"
              >
                <Phone className="h-4 w-4" /> 201-368-3333
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-accent" /> Free delivery
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-accent" /> Same-day refills
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-accent" /> Insurance accepted
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-elegant ring-1 ring-white/40">
              <img
                src={heroImg}
                alt="Pharmacist helping a customer at Westfield Pharmacy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-accent/10" />
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-10 hidden sm:flex items-center gap-3 rounded-2xl glass px-4 py-3 shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                <Pill className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Prescription</div>
                <div className="text-sm font-semibold">Ready in 15 min</div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/3 hidden sm:flex items-center gap-3 rounded-2xl glass px-4 py-3 shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-accent text-accent-foreground">
                <Syringe className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Immunizations</div>
                <div className="text-sm font-semibold">Walk-ins welcome</div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 left-8 flex items-center gap-3 rounded-2xl glass px-4 py-3 shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                <Truck className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Free Delivery</div>
                <div className="text-sm font-semibold">Same-day local</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST + STATS */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Why Westfield
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            Why Families Choose Westfield Pharmacy
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A modern pharmacy experience built around personal care, technology, and the people of
            Westfield, Indiana.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Personalized Care",
              desc: "We know your name and your history.",
            },
            {
              icon: Award,
              title: "Experienced Pharmacists",
              desc: "Decades of combined clinical expertise.",
            },
            {
              icon: Clock,
              title: "Fast Prescription Filling",
              desc: "Most prescriptions ready in 15 minutes.",
            },
            {
              icon: Truck,
              title: "Free Local Delivery",
              desc: "Same-day delivery across Westfield.",
            },
            {
              icon: FileText,
              title: "Modern E-Prescribing",
              desc: "Seamless integration with your doctor.",
            },
            { icon: HeartPulse, title: "Friendly Support", desc: "A team that genuinely cares." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={i}
              className="group rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground transition-transform group-hover:scale-110">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-gradient-primary p-8 text-primary-foreground shadow-elegant md:grid-cols-4 md:p-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="text-center"
            >
              <div className="font-display text-3xl font-bold md:text-5xl">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-primary-foreground/80 md:text-sm">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-soft py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Our Services
              </span>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold md:text-5xl">
                Comprehensive Care Under One Roof
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
            >
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i % 4}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant"
              >
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-soft text-primary transition-colors group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY FEATURE */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-6">
        <div className="grid gap-12 overflow-hidden rounded-3xl bg-gradient-hero p-8 shadow-elegant md:p-14 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Free Local Delivery
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
              Medication Delivered To Your Door
            </h2>
            <p className="mt-4 text-muted-foreground">
              Skip the trip. Our friendly delivery team brings your medication right to your home,
              same day, across Westfield and nearby neighborhoods — at no extra cost.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Same Day Delivery",
                "Easy Refills",
                "Contactless Service",
                "Medication Reminders",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm font-medium">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-accent text-accent-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/delivery"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card transition-transform hover:scale-[1.03]"
            >
              Schedule Delivery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[5/4] overflow-hidden rounded-3xl shadow-elegant ring-1 ring-white/40">
              <img
                src={g4}
                alt="Pharmacy delivery to a patient's door"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-3 rounded-2xl glass px-4 py-3 shadow-card">
              <Truck className="h-5 w-5 text-accent" />
              <span className="text-sm font-semibold">Free same-day delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-soft py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Gallery
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
              Inside Westfield Pharmacy
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {[g1, g2, g3, g5, g6, g4].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08 }}
                className={`group overflow-hidden rounded-2xl shadow-card ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
              >
                <img
                  src={src}
                  alt={`Westfield Pharmacy ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
            >
              View full gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-6">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Three Simple Steps</h2>
        </div>
        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />
          {[
            {
              step: "01",
              title: "Send Prescription",
              desc: "Call, drop off, or have your doctor send it electronically.",
            },
            {
              step: "02",
              title: "We Prepare Medication",
              desc: "Our pharmacists verify, fill, and counsel — usually in 15 minutes.",
            },
            {
              step: "03",
              title: "Pick Up or Get Delivery",
              desc: "Stop by our store or get free same-day delivery.",
            },
          ].map((s, i) => (
            <motion.div
              key={s.step}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="relative rounded-3xl border border-border bg-card p-8 text-center shadow-card"
            >
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant">
                <span className="font-display text-lg font-bold">{s.step}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gradient-hero py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Testimonials
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
              Loved by Westfield Families
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-card backdrop-blur"
              >
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-foreground/85">"{t.text}"</p>
                <div className="mt-5 border-t border-border pt-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSURANCE */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Insurance
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              We Accept Most Insurance Plans
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Don't see your provider? Call us — we likely accept it.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {insurers.map((name) => (
              <div
                key={name}
                className="grid h-20 place-items-center rounded-2xl bg-soft font-display font-bold text-primary/80"
              >
                {name}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href="tel:2013683333"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-card"
            >
              Verify your coverage <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* BIG CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 text-center text-primary-foreground shadow-elegant md:p-16">
          <div className="absolute inset-0 bg-gradient-glow opacity-40" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Your Health Is Our Priority
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/85">
              Switch your prescriptions to Westfield Pharmacy in minutes. We handle the transfer —
              you get the care you deserve.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="tel:2013683333"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-card transition-transform hover:scale-[1.03]"
              >
                <Phone className="h-4 w-4" /> Call Pharmacy
              </a>
              <Link
                to="/refills"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-card transition-transform hover:scale-[1.03]"
              >
                Transfer Prescription <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
