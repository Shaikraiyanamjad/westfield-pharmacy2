import { createFileRoute } from "@tanstack/react-router";
import { Syringe, Shield, Plane, Calendar, Check } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";
const g3 = "/images/g3.jpg";

export const Route = createFileRoute("/immunizations")({
  head: () =>
    pageMeta({
      title: "Immunizations & Vaccines",
      description:
        "Flu shots, COVID-19 vaccines, travel immunizations, and adult vaccines at Westfield Pharmacy. Walk-ins welcome, insurance accepted.",
      path: "/immunizations",
    }),
  component: ImmunizationsPage,
});

const vaccines = [
  {
    icon: Syringe,
    title: "Flu Shots",
    desc: "Seasonal influenza vaccines for ages 3 and up. Walk-ins welcome.",
  },
  {
    icon: Shield,
    title: "COVID-19 Vaccines",
    desc: "Latest CDC-approved formulations, including boosters.",
  },
  {
    icon: Plane,
    title: "Travel Vaccines",
    desc: "Pre-travel consultation and immunizations for international trips.",
  },
  {
    icon: Calendar,
    title: "Adult Immunizations",
    desc: "Shingles, pneumonia, tetanus, hepatitis, HPV, and more.",
  },
];

const faqs = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome for most vaccines. Appointments are recommended for travel consultations.",
  },
  {
    q: "Will my insurance cover it?",
    a: "Most insurance plans, including Medicare Part B and D, cover routine immunizations. We bill on your behalf.",
  },
  {
    q: "What should I bring?",
    a: "Bring a photo ID, your insurance card, and any vaccine records you have.",
  },
  {
    q: "Are there age requirements?",
    a: "Yes — requirements vary by vaccine. Our pharmacists can confirm eligibility for each one.",
  },
];

function ImmunizationsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Immunizations"
        title="Stay protected with vaccines from your local pharmacist"
        subtitle="Westfield Pharmacy offers a full range of vaccines administered by certified pharmacists — fast, friendly, and most are walk-in."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="grid gap-5 sm:grid-cols-2">
          {vaccines.map((v) => (
            <div key={v.title} className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-3xl shadow-elegant">
          <img
            src={g3}
            alt="Pharmacist administering vaccine"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 md:px-6">
        <div className="rounded-3xl bg-gradient-primary p-10 text-center text-primary-foreground shadow-elegant md:p-14">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Book your vaccination today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Walk in any time during business hours, or call to schedule.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="tel:2013683333"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-card"
            >
              Call 201-368-3333
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 md:px-6">
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border bg-card p-5 shadow-card"
            >
              <summary className="flex cursor-pointer items-center justify-between font-display text-base font-semibold">
                {f.q}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-soft text-primary transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
