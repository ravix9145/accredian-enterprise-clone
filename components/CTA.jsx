import { Phone, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-navy-950 pt-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl text-white tracking-tight leading-snug">
              Get expert guidance for your team’s next cohort.
            </h2>
            <p className="mt-3 text-white/60 text-sm sm:text-base leading-relaxed">
              Tell us about your team below, or reach us directly — our
              enterprise team replies within one business day.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <a
              href="tel:+919818329799"
              className="inline-flex items-center gap-2.5 text-white/85 hover:text-white text-sm"
            >
              <Phone size={16} className="text-gold-400" />
              +91 98183 29799
            </a>
            <a
              href="mailto:enterprise@accredian.com"
              className="inline-flex items-center gap-2.5 text-white/85 hover:text-white text-sm"
            >
              <Mail size={16} className="text-gold-400" />
              enterprise@accredian.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
