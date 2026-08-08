import { PAIN_POINTS } from "@/lib/content";

export default function Solutions() {
  return (
    <section id="solutions" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-4">
            The Problem
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-[1.15]">
            Generic training wasn’t built for your engineering org.
          </h2>
          <p className="mt-4 text-slate leading-relaxed">
            Most corporate learning platforms sell the same course catalog to
            every buyer. That works for compliance training. It doesn’t work
            when the goal is a measurably faster, more capable team.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((point, i) => (
            <div
              key={point.title}
              className="rounded-xl border border-line bg-white p-7 hover:border-navy-500/40 hover:shadow-[0_10px_30px_-15px_rgba(15,22,56,0.25)] transition-all duration-300"
            >
              <span className="font-mono text-xs text-navy-500/60">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl text-ink">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate leading-relaxed">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
