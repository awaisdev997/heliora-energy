import Link from "next/link";
import { MessageCircle, Zap } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

/**
 * Persistent mobile actions. Stacked bottom-LEFT so they never overlap the
 * Zoho SalesIQ chat widget, which sits bottom-right.
 */
export function FloatingActions() {
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3 lg:hidden">
      <a
        href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
          "Hi Heliora Energy, I'd like to talk about solar for my property.",
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="inline-flex size-13 items-center justify-center rounded-full bg-teal-500 text-navy-900 shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="size-6" aria-hidden />
      </a>
      <Link
        href="/contact"
        aria-label="Get a free quote"
        className="bg-signature-gradient shadow-amber-glow inline-flex h-13 items-center gap-2 rounded-full px-5 font-heading text-sm font-bold text-navy-900 transition-transform hover:scale-105"
      >
        <Zap className="size-5" aria-hidden />
        Get a Quote
      </Link>
    </div>
  );
}
