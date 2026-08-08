import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-4">
          Results
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-[1.15] max-w-2xl">
          What L&amp;D and engineering leaders say after a cohort.
        </h2>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-xl border border-line bg-white p-7"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl text-gold-500/50 leading-none"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 font-display text-[1.05rem] leading-relaxed text-ink">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-line">
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-slate">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Illustrative testimonials representative of reported outcomes.
        </p>
      </div>
    </section>
  );
}
