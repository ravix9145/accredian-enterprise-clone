import { NAV_LINKS } from "@/lib/content";
import {
  LinkedInGlyph,
  XGlyph,
  YouTubeGlyph,
  InstagramGlyph,
} from "@/components/icons/SocialIcons";

const SOCIALS = [
  { icon: LinkedInGlyph, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: XGlyph, label: "X", href: "https://x.com" },
  { icon: YouTubeGlyph, label: "YouTube", href: "https://youtube.com" },
  { icon: InstagramGlyph, label: "Instagram", href: "https://instagram.com" },
];

const PROGRAM_LINKS = [
  "Generative AI & LLM Systems",
  "Data Science & ML",
  "Product Management",
  "Executive Leadership",
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-line-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-10">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-navy-950 font-display font-semibold text-lg">
                A
              </span>
              <span className="font-display text-lg text-white">
                Accredian <span className="text-gold-400">Enterprise</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/50 leading-relaxed">
              Outcome-driven upskilling for enterprise teams, co-certified
              with premier institutes.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-navy-950 hover:bg-gold-400 hover:border-gold-400 transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest text-white/40 uppercase mb-4">
              Explore
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest text-white/40 uppercase mb-4">
              Programs
            </p>
            <ul className="space-y-3">
              {PROGRAM_LINKS.map((p) => (
                <li key={p}>
                  <a href="#programs" className="text-sm text-white/60 hover:text-white">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest text-white/40 uppercase mb-4">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a href="mailto:enterprise@accredian.com" className="hover:text-white">
                  enterprise@accredian.com
                </a>
              </li>
              <li>
                <a href="tel:+919818329799" className="hover:text-white">
                  +91 98183 29799
                </a>
              </li>
              <li>4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-line-dark flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Accredian Enterprise. Built as a
            portfolio/assignment recreation, not affiliated with Accredian.
          </p>
          <div className="flex gap-5 text-xs text-white/40">
            <a href="#" className="hover:text-white/70">
              Privacy
            </a>
            <a href="#" className="hover:text-white/70">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
