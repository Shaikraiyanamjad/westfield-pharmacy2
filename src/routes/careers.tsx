import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Heart, GraduationCap, Users, ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/careers")({
  head: () =>
    pageMeta({
      title: "Careers",
      description:
        "Join the Westfield Pharmacy team. We're hiring pharmacists, technicians, and delivery staff in Westfield, Indiana.",
      path: "/careers",
    }),
  component: CareersPage,
});

const positions = [
  {
    title: "Staff Pharmacist",
    type: "Full-time",
    desc: "Lead patient consultations and clinical care.",
  },
  {
    title: "Pharmacy Technician",
    type: "Full-time / Part-time",
    desc: "Support prescription filling and customer service.",
  },
  {
    title: "Delivery Driver",
    type: "Part-time",
    desc: "Friendly, reliable driver for free local delivery.",
  },
  {
    title: "Front-of-Store Associate",
    type: "Part-time",
    desc: "Welcome customers and help with OTC and supplements.",
  },
];

const benefits = [
  { icon: Heart, title: "Health Benefits", desc: "Medical, dental, and vision coverage." },
  {
    icon: GraduationCap,
    title: "Continuing Education",
    desc: "Paid CE for pharmacists and technicians.",
  },
  { icon: Users, title: "Team Culture", desc: "Supportive, family-style environment." },
  { icon: Briefcase, title: "Career Growth", desc: "Promotions from within and clear paths." },
];

function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title="Join a pharmacy team that puts people first"
        subtitle="We're looking for caring, motivated professionals to grow with us in Westfield, Indiana."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Open Positions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {positions.map((p) => (
            <div
              key={p.title}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card"
            >
              <div>
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <span className="mt-2 inline-block rounded-full bg-soft px-3 py-1 text-xs font-medium text-primary">
                  {p.type}
                </span>
              </div>
              <a
                href="#apply"
                className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground"
              >
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Benefits & Culture</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-accent text-accent-foreground">
                  <b.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <form
          id="apply"
          className="mt-16 rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-10"
        >
          <h2 className="font-display text-2xl font-bold">Apply Now</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Send us a quick application — we'll be in touch within a week.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Full name"
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <input
              placeholder="Email"
              type="email"
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <input
              placeholder="Phone"
              type="tel"
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <input
              placeholder="Position of interest"
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <textarea
            rows={5}
            placeholder="Tell us about yourself..."
            className="mt-4 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button
            type="button"
            className="mt-5 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant"
          >
            Submit Application
          </button>
        </form>
      </section>
    </PageShell>
  );
}
