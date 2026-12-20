import { NAV_ITEMS } from "../data/portfolioData";

export default function Header({
  activeSection,
  menuOpen,
  setMenuOpen,
  scrolled,
  theme,
  setTheme,
}) {
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a
          className="logo"
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label="Jagrati Pal home"
        >
          Jagrati<span>.</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? "active" : ""}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
            <span className="theme-toggle-label">{theme === "light" ? "Dark" : "Light"}</span>
          </button>

          <a className="nav-contact" href="#contact">
            Let's connect ↗
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
