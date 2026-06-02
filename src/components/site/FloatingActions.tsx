import { Link } from "@tanstack/react-router";
import { Phone, FileText } from "lucide-react";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <Link
        to="/refills"
        className="group flex items-center gap-2 rounded-full bg-gradient-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-105 animate-pulse-glow"
      >
        <FileText className="h-4 w-4" />
        <span className="hidden sm:inline">Refill</span>
      </Link>
      <a
        href="tel:2013683333"
        className="group flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-105"
      >
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">Call</span>
      </a>
    </div>
  );
}
