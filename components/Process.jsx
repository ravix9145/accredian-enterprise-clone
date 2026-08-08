import { PROCESS_STEPS } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-4">
            The Engagement
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-[1.15]">
            From first workshop to measured ROI.
          </h2>
        </div>

        <ol className="mt-14 grid gap-0 md:grid-cols-5 md:gap-5">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.step} className="relative pl-14 md:pl-0 pb-10 md:pb-0">
              {/* connector line */}
              {i < PROCESS_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[19px] top-10 bottom-0 w-px bg-line md:hidden"
                />
              )}
              <span className="absolute left-0 top-0 md:static md:mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-navy-700 font-mono text-sm text-gold-300">
                {step.step}
              </span>
              {i < PROCESS_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute top-5 left-[calc(50%+20px)] right-[-10px] h-px bg-line"
                />
              )}
              <h3 className="font-display text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-slate leading-relaxed pr-2">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
