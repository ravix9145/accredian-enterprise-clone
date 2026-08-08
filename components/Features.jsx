import {
  SearchCheck,
  FlaskConical,
  LayoutDashboard,
  BadgeCheck,
  Users,
  Radar,
} from "lucide-react";
import { FEATURES } from "@/lib/content";

const ICONS = {
  SearchCheck,
  FlaskConical,
  LayoutDashboard,
  BadgeCheck,
  Users,
  Radar,
};

export default function Features() {
  return (
    <section id="features" className="bg-navy-950 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-gold-400 uppercase mb-4">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-white tracking-tight leading-[1.15]">
            Built to run like a delivery team, not a course catalog.
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature) => {
            const Icon = ICONS[feature.icon];
            return (
              <div
                key={feature.title}
                className="group rounded-xl border border-white/10 bg-navy-900/60 p-7 hover:border-gold-500/40 hover:bg-navy-900 transition-colors duration-300"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500/10 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors duration-300">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-lg text-white">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/60 leading-relaxed">
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
