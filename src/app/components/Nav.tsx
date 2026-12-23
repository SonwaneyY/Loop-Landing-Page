import { useEffect, useState } from "react";
import logo from "../logo.png";
import { nav, hero } from "../content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav
        aria-label="Main"
        className={`pointer-events-auto mx-auto flex h-14 max-w-[78.5rem] items-center justify-between rounded-full border pr-2 pl-3 sm:pl-5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-loop ${
          scrolled
            ? "border-ink/8 bg-sheet/85 shadow-[0_8px_32px_-12px_rgb(20_21_42/0.25)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center" aria-label="Loop, back to top">
          <img src={logo} alt="Loop" width={720} height={280} className="h-8 w-auto" />
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden rounded-full px-3.5 py-2 text-sm text-ink-2 transition-colors duration-200 hover:text-ink sm:block"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="ml-1 rounded-full bg-ink px-4.5 py-2.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-iris-deep"
          >
            {hero.primaryCta}
          </a>
        </div>
      </nav>
    </header>
  );
}
