import { pricing } from "../content";
import { Arrow, Check, Reveal } from "./primitives";

/** Three plans on one sheet. Choosing one carries it into the waitlist form. */
export function Pricing({ onChoose }: { onChoose: (plan: string) => void }) {
  return (
    <section id="pricing" className="bg-sheet">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="label mb-6 text-iris-deep">{pricing.label}</p>
            <h2 className="display text-[clamp(2.25rem,4.4vw,4rem)]">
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
                className={`flex flex-col border-t border-ink/12 p-7 first:border-t-0 sm:p-9 lg:border-t-0 lg:border-l lg:first:border-l-0 ${
                  featured ? "bg-night text-mist" : "bg-sheet"
                }`}
              >
                <div className="flex h-7 items-center justify-between">
                  <h3 className={`label ${featured ? "text-iris-bright" : "text-ink-2"}`}>{tier.name}</h3>
                  {tier.badge && (
                    <span className="label rounded-full bg-iris px-2.5 py-1 text-white">{tier.badge}</span>
                  )}
                </div>

                <p className="mt-8 flex items-baseline gap-2">
                  <span className="display text-[4.25rem] leading-none" style={{ fontVariantNumeric: "lining-nums" }}>
                    ${tier.price}
                  </span>
                  <span className={featured ? "text-haze" : "text-ink-3"}>/ month</span>
                </p>

                <p className={`mt-5 leading-relaxed ${featured ? "text-mist" : "text-ink"}`}>
                  {tier.capacity}
                  <br />
                  <span className={featured ? "text-haze" : "text-ink-2"}>{tier.comms}</span>
                </p>

                <ul
                  className={`mt-8 flex-1 space-y-3 border-t pt-8 pb-10 text-[15px] ${featured ? "border-white/12" : "border-ink/10"}`}
                >
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`mt-0.5 shrink-0 ${featured ? "text-iris-bright" : "text-iris"}`} />
                      <span className={featured ? "text-mist/90" : "text-ink-2"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#waitlist"
                  onClick={() => onChoose(tier.plan)}
                  className={`group inline-flex items-center justify-between gap-2 rounded-full py-3.5 pr-5 pl-6 text-[15px] font-medium transition-colors duration-200 ${
                    featured
                      ? "bg-mist text-night hover:bg-white"
                      : "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper"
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
