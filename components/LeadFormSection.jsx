import { Clock, ShieldCheck, Users2 } from "lucide-react";
import LeadForm from "./LeadForm";

const REASSURANCES = [
  {
    icon: Clock,
    title: "Reply within 1 business day",
    body: "A solutions consultant reaches out to schedule your discovery call.",
  },
  {
    icon: Users2,
    title: "No generic sales deck",
    body: "The first call is about your team's actual skill gaps, not a pitch.",
  },
  {
    icon: ShieldCheck,
    title: "Your data stays yours",
    body: "Details you share here are used only to prepare for the call.",
  },
];

export default function LeadFormSection() {
  return (
    <section id="lead-form" className="bg-navy-950 pb-24 md:pb-32 pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-2xl bg-paper p-6 sm:p-10 lg:p-14 grid lg:grid-cols-[0.85fr_1.15fr] gap-12">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-4">
              Get Started
            </p>
            <h2 className="font-display text-3xl text-ink tracking-tight leading-[1.15]">
              Tell us about your team.
            </h2>
            <p className="mt-3 text-sm text-slate leading-relaxed">
              Fill in the details below and our enterprise team will follow up
              to scope a program around your goals.
            </p>

            <ul className="mt-10 space-y-6">
              {REASSURANCES.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-700/10 text-navy-700">
                    <item.icon size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {item.title}
                    </p>
                    <p className="text-sm text-slate mt-0.5 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
