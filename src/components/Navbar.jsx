import useTheme from "../hooks/useTheme";
import StackDrawer from "./StackDrawer";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Logo() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="var(--logo-bg)" />
      <path
        d="M13 15h16c10 0 15 5 15 13 0 5-2 8-6 10 6 1 10 5 10 11 0 7-6 12-16 12H13V15Zm12 10v9h4c3 0 5-2 5-5s-2-4-5-4h-4Zm0 18v9h6c3 0 5-2 5-5s-2-4-5-4h-6Z"
        fill="var(--logo-fg)"
        transform="translate(0 -6)"
      />
      <circle cx="51" cy="14" r="5" fill="var(--accent)" />
    </svg>
  );
}

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="site-nav">
      <div className="container site-nav-inner">
        <a className="brand" href="#top" aria-label="Dwi Bagaskara, back to top">
          <Logo />
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <StackDrawer />
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={() => setTheme(nextTheme)}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            <i className="bi bi-sun theme-icon-sun" aria-hidden="true" />
            <i className="bi bi-moon-stars theme-icon-moon" aria-hidden="true" />
          </button>
          <a
            className="pill-button"
            href="/cv_dwi-bagaskara.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
