import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Pill,
  Syringe,
  HeartPulse,
  Activity,
  Package,
  Sparkles,
  Truck,
  FileText,
  ClipboardList,
  Stethoscope,
  ShieldCheck,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/services")({
  head: () =>
    pageMeta({
      title: "Pharmacy Services",
      description:
        "Prescription medication, immunizations, OTC, DME, supplements, free local delivery, patient counseling, and more at Westfield Pharmacy in Indiana.",
      path: "/services",
    }),
  component: ServicesPage,
});

const services = [
  {
    icon: Pill,
    title: "Prescription Medicine",
    desc: "Fast, accurate filling with personal attention. Most prescriptions ready in 15 minutes.",
    benefits: ["Auto-refills", "Generic options", "Synchronization"],
  },
  {
    icon: Syringe,
    title: "Immunizations",
    desc: "Flu, COVID-19, shingles, travel, and adult wellness vaccines administered by certified pharmacists.",
    benefits: ["Walk-ins welcome", "Insurance billed", "All ages"],
  },
  {
    icon: HeartPulse,
    title: "OTC Medications",
    desc: "Trusted over-the-counter brands with expert guidance on selection.",
    benefits: ["Cold & flu", "Pain relief", "Allergy"],
  },
  {
    icon: Activity,
    title: "Diabetic Supplies",
    desc: "Meters, test strips, lancets, and complete diabetic care kits.",
    benefits: ["Medicare billing", "Brand variety", "Education"],
  },
  {
    icon: Package,
    title: "Durable Medical Equipment",
    desc: "DME for home use — mobility, respiratory, recovery, and daily living.",
    benefits: ["Insurance billing", "Local delivery", "Setup support"],
  },
  {
    icon: Sparkles,
    title: "Supplements & Vitamins",
    desc: "Premium wellness brands curated by our pharmacists.",
    benefits: ["Quality tested", "Pharmacist picks", "Wide selection"],
  },
  {
    icon: Truck,
    title: "Free Local Delivery",
    desc: "Same-day medication delivery across Westfield at no cost.",
    benefits: ["Same day", "Contactless", "Tracking"],
  },
  {
    icon: FileText,
    title: "E-Prescribing",
    desc: "Direct electronic prescriptions from your physician — no paper needed.",
    benefits: ["Faster fills", "Fewer errors", "Easy refills"],
  },
  {
    icon: ClipboardList,
    title: "Patient Counseling",
    desc: "Clear, one-on-one guidance on dosing, interactions, and side effects.",
    benefits: ["Private", "Multilingual", "Free"],
  },
  {
    icon: Stethoscope,
    title: "Pharmacist Consultation",
    desc: "Medication therapy management and personalized care reviews.",
    benefits: ["By appointment", "Comprehensive", "Insurance billed"],
  },
  {
    icon: ShieldCheck,
    title: "Surgical & Medical Supplies",
    desc: "Clinical-grade supplies for home recovery and care.",
    benefits: ["Quality brands", "Quick fulfillment", "Bulk options"],
  },
  {
    icon: Briefcase,
    title: "Office & Corporate Supplies",
    desc: "Workplace first aid and wellness orders with corporate billing.",
    benefits: ["Bulk pricing", "Net terms", "Recurring orders"],
  },
];

function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Services"
        title="Complete pharmacy care, expertly delivered"
        subtitle="Westfield Pharmacy offers a full spectrum of clinical and convenience services — backed by experienced pharmacists who know your name."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.06 }}
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground transition-transform group-hover:scale-110">
                <s.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-foreground/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-gradient-primary p-10 text-center text-primary-foreground shadow-elegant md:p-14">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Need help choosing a service?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Our pharmacists are happy to guide you. Give us a call or stop by anytime.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="tel:2013683333"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-card"
            >
              Call 201-368-3333
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
