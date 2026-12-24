import { pricing } from "../content";
import { Arrow, Reveal } from "./primitives";

/** Three plans on one sheet. Choosing one carries it into the waitlist form. */
export function Pricing({ onChoose }: { onChoose: (plan: string) => void }) {
  return (
    <section id="pricing">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="display text-[clamp(2rem,4.4vw,4rem)]">
              {pricing.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <p className="text-ink-2 lg:pb-2">{pricing.footnote}</p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-12 grid overflow-hidden rounded-2xl border border-ink/12 lg:mt-16 lg:grid-cols-3"
        >
          {pricing.tiers.map((tier) => {
            const featured = Boolean(tier.featured);
            return (
              <article
                key={tier.name}
                className={`group relative flex flex-col border-t border-ink/12 p-7 transition-colors duration-300 first:border-t-0 sm:p-9 lg:border-t-0 lg:border-l lg:first:border-l-0 ${
                  featured ? "bg-night text-mist hover:bg-night-2" : "bg-sheet hover:bg-iris-soft/40"
                }`}
              >
                <div className="flex h-8 items-center justify-between">
                  <h3 className="font-serif text-[1.75rem] leading-none tracking-[-0.015em]">{tier.name}</h3>
                  {tier.badge && (
                    <span className="rounded-full bg-iris-deep px-3 py-1 text-[13px] font-medium text-white">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-7 flex items-baseline gap-2">
                  <span className="display text-[4.25rem] leading-none" style={{ fontVariantNumeric: "lining-nums" }}>
                    ${tier.price}
                  </span>
                  <span className={featured ? "text-haze" : "text-ink-3"}>/ month</span>
                </p>

                <ul className={`mt-8 flex-1 space-y-2.5 pb-10 ${featured ? "text-mist/90" : "text-ink-2"}`}>
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                {/* The link stretches over the card, so a click anywhere chooses the plan. */}
                <a
                  href="#waitlist"
                  onClick={() => onChoose(tier.plan)}
                  className={`after:absolute after:inset-0 inline-flex items-center justify-between gap-2 rounded-full py-3.5 pr-5 pl-6 text-[15px] font-medium transition-colors duration-200 ${
                    featured
                      ? "bg-mist text-night group-hover:bg-white"
                      : "border border-ink/15 text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                  }`}
                >
                  <span>
                    {pricing.cta}
                    <span className="sr-only"> for {tier.name}</span>
                  </span>
                  <Arrow className="transition-transform duration-300 ease-loop group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
