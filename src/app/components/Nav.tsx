import logo from "../logo.png";
import { nav, hero } from "../content";

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-5 sm:pt-5">
      <nav
        aria-label="Main"
        className="pointer-events-auto mx-auto flex h-14 max-w-[78.5rem] items-center justify-between rounded-full border border-white/50 bg-sheet/92 pr-2 pl-3 shadow-[0_8px_32px_-14px_rgb(23_21_43/0.3)] backdrop-blur-xl sm:pl-5"
      >
        <a href="#top" className="flex h-11 items-center" aria-label="Loop, back to top">
          <img src={logo} alt="Loop" width={720} height={280} className="h-8 w-auto" />
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden h-11 items-center rounded-full px-3.5 text-sm text-ink-2 transition-colors duration-200 hover:text-ink sm:flex"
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
