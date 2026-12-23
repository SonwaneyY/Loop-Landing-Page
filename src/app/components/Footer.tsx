import logo from "../logo.png";
import { footer, nav } from "../content";

export function Footer() {
  return (
    <footer className="bg-[#0a0e1c] text-haze">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col gap-8 border-t border-white/12 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <img src={logo} alt="Loop" width={720} height={280} className="h-8 w-auto self-start" />
            <p className="font-serif text-lg text-mist">{footer.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
            {[...nav, { label: "Join the waitlist", href: "#waitlist" }].map((link) => (
              <a key={link.href} href={link.href} className="transition-colors duration-200 hover:text-mist">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="label pb-10 text-haze/75">{footer.copyright}</p>
      </div>
    </footer>
  );
}
