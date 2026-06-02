import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Truck, Clock, ShieldCheck, MapPin, Check } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";
const g4 = "/images/g4.jpg";

export const Route = createFileRoute("/delivery")({
  head: () =>
    pageMeta({
      title: "Free Local Delivery",
      description:
        "Free same-day medication delivery across Westfield, Indiana. Contactless, secure, and convenient.",
      path: "/delivery",
    }),
  component: DeliveryPage,
});

const features = [
  { icon: Truck, title: "Same-Day Delivery", desc: "Order before 3 PM for same-day delivery." },
  { icon: Clock, title: "Flexible Windows", desc: "Choose a time that fits your schedule." },
  {
    icon: ShieldCheck,
    title: "Contactless & Secure",
    desc: "Discreet packaging and signature options.",
  },
  {
    icon: MapPin,
    title: "Westfield & Nearby",
    desc: "Free across Westfield and surrounding areas.",
  },
];

const steps = [
  { step: "1", title: "Request delivery", desc: "Submit a refill or call us to request delivery." },
  { step: "2", title: "We prepare it", desc: "Our team fills and double-checks your order." },
  { step: "3", title: "Delivered to you", desc: "A friendly courier brings it to your door." },
];

const faqs = [
  {
    q: "Is delivery really free?",
    a: "Yes — local delivery within our service area is always free, no minimum order.",
  },
  {
    q: "How fast is same-day?",
    a: "Orders placed before 3 PM are typically delivered the same business day.",
  },
  {
    q: "Do you deliver controlled medications?",
    a: "Yes, with required signature and ID verification on arrival.",
  },
];

function DeliveryPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <PageHero
        eyebrow="Delivery Service"
        title="Free same-day medication delivery in Westfield"
        subtitle="Skip the trip. Our delivery team brings your prescriptions, OTC items, and medical supplies right to your door — at no cost."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-3xl shadow-elegant">
          <img
            src={g4}
            alt="Westfield Pharmacy delivery"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-accent text-accent-foreground">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            How Delivery Works
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-3xl border border-border bg-card p-8 text-center shadow-card"
              >
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-primary font-display text-lg font-bold text-primary-foreground">
                  {s.step}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Request Delivery</h2>
          <p className="mt-3 text-muted-foreground">
            Fill out the form and we'll confirm your delivery window.
          </p>
          <div className="mt-8 space-y-3">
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
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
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
              <h3 className="mt-4 font-display text-xl font-bold">Delivery requested!</h3>
              <p className="mt-2 text-muted-foreground">
                We'll call you shortly to confirm your window.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {[
                ["Full Name", "text"],
                ["Phone", "tel"],
                ["Delivery Address", "text"],
                ["Prescription # (if known)", "text"],
              ].map(([label, type]) => (
                <div key={label}>
                  <label className="text-sm font-medium">{label}</label>
                  <input
                    type={type}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              ))}
              <button className="w-full rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant">
                Schedule Delivery
              </button>
            </div>
          )}
        </form>
      </section>
    </PageShell>
  );
}
