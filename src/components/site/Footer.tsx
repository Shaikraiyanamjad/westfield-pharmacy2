import { Link } from "@tanstack/react-router";
import {
  Pill,
  Phone,
  Printer,
  MapPin,
  Clock,
  Mail,
  Globe,
  MessageCircle,
  Heart,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-primary-dark text-primary-foreground">
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Westfield Pharmacy logo"
                className="h-10 max-w-[140px] min-w-[40px] object-contain"
              />
              <span className="sr-only">Westfield Pharmacy</span>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/75">
              Your trusted community pharmacy in Westfield, Indiana. Personalized care backed by
              modern technology.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, MessageCircle, Heart].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition-colors hover:bg-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-light">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["/about", "About Us"],
                ["/services", "Services"],
                ["/refills", "Refill Prescription"],
                ["/immunizations", "Immunizations"],
                ["/delivery", "Delivery Service"],
                ["/resources", "Patient Resources"],
                ["/careers", "Careers"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-primary-foreground/80 hover:text-accent-light">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-light">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-accent" />
                <a href="tel:2013683333">201-368-3333</a>
              </li>
              <li className="flex items-start gap-2">
                <Printer className="mt-0.5 h-4 w-4 text-accent" /> Fax: 201-368-3334
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" /> Westfield, Indiana
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-accent" /> care@westfieldrx.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-light">
              Hours
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" /> Mon – Fri: 9:00 AM – 7:00 PM
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" /> Saturday: 10:00 AM – 5:00 PM
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" /> Sunday: Closed
              </li>
            </ul>
            <form className="mt-5">
              <label className="text-xs text-primary-foreground/70">Health newsletter</label>
              <div className="mt-2 flex overflow-hidden rounded-full bg-white/10">
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full bg-transparent px-4 py-2 text-sm placeholder:text-primary-foreground/50 focus:outline-none"
                />
                <button className="bg-accent px-4 text-sm font-semibold">Join</button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-primary-foreground/60 md:flex-row">
          <p>© {new Date().getFullYear()} Westfield Pharmacy. All rights reserved.</p>
          <p>Licensed pharmacy serving Westfield, Indiana and surrounding areas.</p>
        </div>
      </div>
    </footer>
  );
}
