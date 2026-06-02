import { createFileRoute } from "@tanstack/react-router";
import {
  FileText,
  BookOpen,
  ShieldCheck,
  ArrowRightLeft,
  Pill,
  HelpCircle,
  Download,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/resources")({
  head: () =>
    pageMeta({
      title: "Patient Resources",
      description:
        "Medication guides, health tips, insurance information, prescription transfer, and FAQs from Westfield Pharmacy.",
      path: "/resources",
    }),
  component: ResourcesPage,
});

const resources = [
  {
    icon: BookOpen,
    title: "Medication Guides",
    desc: "Easy-to-read guides for common prescriptions.",
  },
  { icon: Pill, title: "Drug Information", desc: "Side effects, interactions, and proper use." },
  {
    icon: ShieldCheck,
    title: "Insurance Information",
    desc: "Plans we accept and how to verify coverage.",
  },
  {
    icon: ArrowRightLeft,
    title: "Prescription Transfer",
    desc: "Switch your prescriptions to us in minutes.",
  },
  {
    icon: FileText,
    title: "Health Tips",
    desc: "Seasonal wellness articles from our pharmacists.",
  },
  { icon: HelpCircle, title: "FAQs", desc: "Quick answers to your most common questions." },
];

const downloads = [
  "Prescription Transfer Form",
  "New Patient Intake Form",
  "Medication List Template",
  "Insurance Coverage Checklist",
];

function ResourcesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Patient Resources"
        title="Tools to help you manage your health"
        subtitle="Guides, downloads, and answers — all in one place."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <div
              key={r.title}
              className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                <r.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Downloadable Forms</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {downloads.map((d) => (
              <a
                key={d}
                href="#"
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-soft p-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4 text-accent" /> {d}
                </span>
                <span className="text-xs text-muted-foreground">PDF</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
