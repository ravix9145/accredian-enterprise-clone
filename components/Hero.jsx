import { ArrowRight, CheckCircle2 } from "lucide-react";

const PARTNERS = ["IIT-Grade Faculty", "IIM Case Method", "Global University Network"];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-950 pt-28 pb-20 md:pt-40 md:pb-28"
    >
      {/* Ledger-line backdrop: faint horizontal rules, nods to transcript/dashboard motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #fff 0px, #fff 1px, transparent 1px, transparent 48px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-10 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-gold-400 uppercase mb-5 reveal">
            Enterprise Learning, Not Off-The-Shelf
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-white tracking-tight reveal [animation-delay:80ms] [animation-fill-mode:backwards]">
            Upskill your teams in the tools they’ll actually use{" "}
            <span className="text-gold-400">on Monday.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-white/70 leading-relaxed reveal [animation-delay:160ms] [animation-fill-mode:backwards]">
            Accredian Enterprise designs Generative AI, Data Science, and
            Leadership programs around your stack, your data, and your
            timelines — co-certified with premier institutes, and measured
            like a product, not a workshop.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3.5 reveal [animation-delay:240ms] [animation-fill-mode:backwards]">
            <a
              href="#lead-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold px-6 py-3.5 transition-colors"
            >
              Book a discovery call
              <ArrowRight size={18} strokeWidth={2.5} />
            </a>
            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/50 text-white font-semibold px-6 py-3.5 transition-colors"
            >
              Explore programs
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 reveal [animation-delay:320ms] [animation-fill-mode:backwards]">
            {PARTNERS.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2 text-sm text-white/60"
              >
                <CheckCircle2 size={16} className="text-gold-400 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Signature visual: a CSS-built credential / cohort dashboard card */}
        <div className="relative reveal [animation-delay:200ms] [animation-fill-mode:backwards]">
          <div className="relative mx-auto max-w-sm rounded-2xl border border-white/10 bg-navy-900/80 backdrop-blur p-6 shadow-2xl rotate-[1.5deg] hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-white/40 uppercase">
                  Cohort Ledger
                </p>
                <p className="font-display text-lg text-white mt-0.5">
                  Data Engineering — Batch 12
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                <CheckCircle2 size={18} strokeWidth={2.5} />
              </span>
            </div>

            <dl className="mt-5 space-y-4 font-mono">
              {[
                { label: "Completion", value: 92, unit: "%" },
                { label: "Assessment avg.", value: 88, unit: "%" },
                { label: "Skill velocity", value: 74, unit: "%" },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-xs text-white/60 mb-1.5">
                    <dt>{row.label}</dt>
                    <dd className="tabular text-gold-300">{row.value}{row.unit}</dd>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300"
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <p className="text-xs text-white/40">Updated live</p>
              <p className="font-mono text-xs text-white/60 tabular">
                24 learners
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 hidden sm:flex h-20 w-20 rotate-[-8deg] items-center justify-center rounded-full border-2 border-gold-500/70 text-center">
            <span className="font-display text-[11px] leading-tight text-gold-300">
              Co-
              <br />
              Certified
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
