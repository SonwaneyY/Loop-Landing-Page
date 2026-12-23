import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import night from "../../assets/night.webp";
import { WAITLIST_ENDPOINT, cost, waitlist } from "../content";
import { Arrow, EASE, Ring, StatusRing, useRingProgress } from "./primitives";

const fieldBase =
  "w-full appearance-none rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-[1.0625rem] placeholder:text-haze/60 transition-colors duration-200 hover:border-white/40 focus:border-iris-bright focus:outline-none";
const fieldClass = `${fieldBase} text-mist`;

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label flex items-center gap-2 text-haze">
        {label}
        {optional && <span className="tracking-normal normal-case text-haze/75">optional</span>}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  options,
  placeholder,
  required,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldBase} cursor-pointer pr-8 ${value ? "text-mist" : "text-haze/60"}`}
      >
        <option value="" disabled={required} className="text-haze">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-mist">
            {option}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 16 16"
        className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-haze"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

/** The closing fold. The loop left open in the stat fold closes here. */
export function Waitlist({ plan, onPlanChange }: { plan: string; onPlanChange: (plan: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [ats, setAts] = useState("");
  const [atsOther, setAtsOther] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const ringRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ringRef, { once: true, margin: "0px 0px -30% 0px" });
  const progress = useRingProgress(1, inView, cost.primary.value / 100);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          role,
          plan,
          ats: ats === "Other" ? atsOther : ats,
        }),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="waitlist" className="relative isolate overflow-hidden bg-night text-mist [color-scheme:dark]">
      <img
        src={night}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover object-[5%_100%] lg:object-bottom"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-36">
        <div ref={ringRef} className="lg:col-span-6">
          <Ring progress={progress} className="mx-auto w-full max-w-[19rem] sm:max-w-[27rem] lg:mx-0 lg:max-w-[31rem]">
            <h2 className="display max-w-[7.5em] text-[clamp(2.125rem,4vw,3.5rem)]">{waitlist.headline}</h2>
            <p className="mt-4 max-w-[13rem] text-sm leading-snug text-mist/90 sm:max-w-[16rem] sm:text-base">
              {waitlist.body}
            </p>
          </Ring>
        </div>

        <div className="rounded-3xl border border-white/12 bg-night/70 p-6 backdrop-blur-md sm:p-10 lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                role="status"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <StatusRing closed className="size-8 text-iris-bright" />
                <p className="display mt-6 text-[2.75rem]">{waitlist.successTitle}</p>
                <p className="mt-4 max-w-sm text-lg leading-relaxed text-haze">{waitlist.successBody}</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                className="space-y-7"
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid gap-7 sm:grid-cols-2">
                  <Field id="name" label="Full name">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Jordan Marsh"
                      className={fieldClass}
                    />
                  </Field>
                  <Field id="email" label="Work email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="jordan@company.com"
                      className={fieldClass}
                    />
                  </Field>
                </div>

                <Field id="role" label="Your role">
                  <Select
                    id="role"
                    value={role}
                    onChange={setRole}
                    options={waitlist.roles}
                    placeholder="Select a role"
                    required
                  />
                </Field>

                <div className="grid gap-7 sm:grid-cols-2">
                  <Field id="ats" label="Current ATS" optional>
                    <Select
                      id="ats"
                      value={ats}
                      onChange={setAts}
                      options={waitlist.atsOptions}
                      placeholder="Select an ATS"
                    />
                  </Field>
                  <Field id="plan" label="Plan" optional>
                    <Select
                      id="plan"
                      value={plan}
                      onChange={onPlanChange}
                      options={waitlist.plans}
                      placeholder="Select a plan"
                    />
                  </Field>
                </div>

                {ats === "Other" && (
                  <Field id="atsOther" label="Which ATS?" optional>
                    <input
                      id="atsOther"
                      name="atsOther"
                      type="text"
                      value={atsOther}
                      onChange={(event) => setAtsOther(event.target.value)}
                      placeholder="Name of your ATS"
                      className={fieldClass}
                    />
                  </Field>
                )}

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group flex w-full items-center justify-between rounded-full bg-mist py-4 pr-6 pl-7 font-medium text-night transition-colors duration-200 hover:bg-white disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending" : waitlist.submit}
                    <Arrow className="transition-transform duration-300 ease-loop group-hover:translate-x-1" />
                  </button>

                  {status === "error" && (
                    <p role="alert" className="mt-4 text-sm text-[#f0a48e]">
                      {waitlist.error}
                    </p>
                  )}

                  <p className="mt-5 text-sm text-haze/80">{waitlist.note}</p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
