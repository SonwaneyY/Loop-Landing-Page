import logo from "../logo.png";
import { footer, nav } from "../content";

export function Footer() {
  return (
    <footer className="bg-[#0a0e1c] text-haze">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-6">
          <img src={logo} alt="Loop" width={720} height={280} className="h-8 w-auto" />
          <p className="text-sm">{footer.copyright}</p>
        </div>
        <nav aria-label="Footer" className="-mx-3 flex text-sm">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex h-11 items-center px-3 transition-colors duration-200 hover:text-mist"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
