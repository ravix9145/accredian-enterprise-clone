import { PROGRAM_TRACKS } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export default function Programs() {
  return (
    <section id="programs" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-4">
              Program Tracks
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-[1.15]">
              Six domains. One curriculum standard.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate leading-relaxed">
            Every track is co-designed with academic partners and adapted to
            your team’s baseline before the first session.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAM_TRACKS.map((track) => (
            <a
              key={track.title}
              href="#lead-form"
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-7 min-h-[190px] hover:border-navy-700 hover:shadow-[0_10px_30px_-15px_rgba(15,22,56,0.25)] transition-all duration-300"
            >
              <div>
                <span className="inline-block rounded-full bg-navy-700/8 px-2.5 py-1 font-mono text-[10px] tracking-widest text-navy-600">
                  {track.tag}
                </span>
                <h3 className="mt-4 font-display text-xl text-ink">
                  {track.title}
                </h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">
                  {track.body}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 group-hover:text-gold-600 transition-colors">
                Enquire for this track
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
