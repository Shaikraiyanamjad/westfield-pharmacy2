import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Users, Award, ShieldCheck, Sparkles, Target } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";
const g6 = "/images/g6.jpg";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta({
      title: "About Us",
      description:
        "Learn about Westfield Pharmacy — a community-first pharmacy in Westfield, Indiana committed to personalized care, professional expertise, and modern convenience.",
      path: "/about",
    }),
  component: AboutPage,
});

const values = [
  { icon: Heart, title: "Patient First", desc: "Every decision starts with what's best for you." },
  {
    icon: ShieldCheck,
    title: "Trust & Safety",
    desc: "Accuracy, privacy, and clinical excellence.",
  },
  { icon: Users, title: "Community", desc: "We're proud neighbors serving Westfield families." },
  { icon: Sparkles, title: "Modern Care", desc: "Technology that simplifies your healthcare." },
  { icon: Target, title: "Outcomes", desc: "We measure success by your wellbeing." },
  { icon: Award, title: "Excellence", desc: "Decades of pharmacist experience on staff." },
];

const timeline = [
  {
    year: "2008",
    title: "Westfield Pharmacy founded",
    desc: "Opened our doors with a mission of personal care.",
  },
  {
    year: "2013",
    title: "Free local delivery launched",
    desc: "Bringing medication to the doorsteps of our community.",
  },
  {
    year: "2018",
    title: "Immunization program expanded",
    desc: "Added travel, COVID, and adult wellness vaccines.",
  },
  {
    year: "2023",
    title: "Modern E-Prescribing",
    desc: "Seamless digital workflow with local physicians.",
  },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Westfield Pharmacy"
        title="A community pharmacy built on care, expertise, and trust"
        subtitle="For over 15 years, Westfield Pharmacy has been the trusted neighborhood pharmacy of Westfield, Indiana — combining the warmth of local service with the clinical excellence patients deserve."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-elegant">
            <img
              src={g6}
              alt="Westfield Pharmacy team"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Our Story
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            More than a pharmacy — a partner in your health
          </h2>
          <p className="mt-5 text-muted-foreground">
            Westfield Pharmacy was founded by pharmacists who believed healthcare should feel
            personal again. We know our patients by name, understand their stories, and design
            services around their lives — from young families to seniors who need a familiar voice
            on the phone.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today we serve thousands of Westfield neighbors with prescription care, immunizations,
            durable medical equipment, and free local delivery — all backed by the kind of attention
            only a local pharmacy can provide.
          </p>
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Our Values</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              The principles that shape every interaction we have with our patients.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-3xl border border-border bg-card p-6 shadow-card"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Our Journey</h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-6">
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-6 rounded-3xl border border-border bg-card p-6 shadow-card"
            >
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-accent font-display text-sm font-bold text-accent-foreground">
                {t.year}
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
