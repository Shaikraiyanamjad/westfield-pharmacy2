import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Check, Upload } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/refills")({
  head: () =>
    pageMeta({
      title: "Prescription Refills",
      description:
        "Request a prescription refill online at Westfield Pharmacy. Fast, secure, and free local delivery available.",
      path: "/refills",
    }),
  component: RefillsPage,
});

function RefillsPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <PageShell>
      <PageHero
        eyebrow="Refill Prescription"
        title="Request a refill in under a minute"
        subtitle="Fill out the form below and our pharmacy team will prepare your medication. We'll text or call when it's ready — or deliver it free."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-5">
          {[
            { title: "Fast Turnaround", desc: "Most refills ready in 15 minutes." },
            { title: "Free Local Delivery", desc: "Same-day delivery across Westfield." },
            { title: "Secure & Private", desc: "Your information is encrypted and protected." },
            { title: "Insurance Billed", desc: "We handle the paperwork for you." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-accent text-accent-foreground">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="font-display font-semibold">{f.title}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-10">
          {submitted ? (
            <div className="py-10 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-accent text-accent-foreground">
                <Check className="h-8 w-8" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold">Refill request received</h2>
              <p className="mt-2 text-muted-foreground">
                We'll contact you shortly with pickup or delivery details.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold">Refill Request</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Patient Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Date of Birth" name="dob" type="date" />
                <Field label="Prescription Number" name="rx" required />
                <Field label="Doctor Name" name="doctor" />
              </div>

              <div>
                <label className="text-sm font-medium">Delivery preference</label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {["Pickup in-store", "Free local delivery"].map((opt) => (
                    <label
                      key={opt}
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-soft p-3 text-sm font-medium hover:border-primary"
                    >
                      <input
                        type="radio"
                        name="delivery"
                        defaultChecked={opt === "Pickup in-store"}
                        className="accent-primary"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Message (optional)</label>
                <textarea
                  rows={3}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Any special instructions..."
                />
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-soft p-5 text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary">
                <Upload className="h-4 w-4" />
                Upload prescription image (optional)
                <input type="file" className="hidden" />
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.01]"
              >
                Submit Refill Request
              </button>
              <p className="text-center text-xs text-muted-foreground">
                By submitting, you consent to be contacted by Westfield Pharmacy regarding your
                prescription.
              </p>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
