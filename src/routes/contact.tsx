import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Printer, MapPin, Clock, Mail, Check } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta({
      title: "Contact Us",
      description:
        "Contact Westfield Pharmacy — phone 201-368-3333, fax 201-368-3334. Visit us in Westfield, Indiana.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        subtitle="Questions about prescriptions, insurance, delivery, or vaccines? Our team is here to help."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[
            { icon: Phone, label: "Phone", value: "201-368-3333", href: "tel:2013683333" },
            { icon: Printer, label: "Fax", value: "201-368-3334" },
            {
              icon: Mail,
              label: "Email",
              value: "care@westfieldrx.com",
              href: "mailto:care@westfieldrx.com",
            },
            { icon: MapPin, label: "Location", value: "Westfield, Indiana" },
            { icon: Clock, label: "Hours", value: "Mon–Fri 9–7 · Sat 10–5 · Sun Closed" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href || "#"}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                <div className="mt-1 font-display font-semibold">{c.value}</div>
              </div>
            </a>
          ))}
          <div className="rounded-2xl border border-accent/30 bg-accent/10 p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent">
              Emergency
            </div>
            <p className="mt-1 text-sm text-foreground">
              For medical emergencies, please dial 911 immediately.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <iframe
              title="Westfield Pharmacy location"
              src="https://www.google.com/maps?q=Westfield+Indiana&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-8"
          >
            {sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-accent text-accent-foreground">
                  <Check className="h-8 w-8" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">Message sent!</h3>
                <p className="mt-2 text-muted-foreground">
                  We'll get back to you within one business day.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold">Send us a message</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Your name"
                    className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <input
                  placeholder="Subject"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <button className="rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant">
                  Send Message
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
    </PageShell>
  );
}
