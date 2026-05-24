import { useState, useEffect } from "react";

const links = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@500&display=swap');

        .nav-root {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 50;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.3s, box-shadow 0.3s;
          background: ${scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.7)"};
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: ${scrolled ? "0 1px 0 rgba(0,0,0,0.07)" : "none"};
        }

        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
        }
        .nav-logo-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #0d9488;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .nav-logo-wordmark {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 500;
          color: #0f172a;
          letter-spacing: -0.01em;
          line-height: 1;
        }
        .nav-logo-sub {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #64748b;
          margin-top: 1px;
        }

        .nav-links {
          display: flex;
          gap: 2px;
          align-items: center;
        }
        @media (max-width: 767px) { .nav-links { display: none; } }

        .nav-link {
          font-size: 14px;
          font-weight: 500;
          color: #475569;
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 100px;
          transition: color 0.15s, background 0.15s;
          position: relative;
        }
        .nav-link:hover { color: #0f172a; background: #f1f5f9; }
        .nav-link.active { color: #0d9488; background: #f0fdf9; }

        .nav-cta {
          background: #0d9488;
          color: #fff;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 9px 20px;
          border-radius: 100px;
          letter-spacing: 0.01em;
          transition: background 0.15s, transform 0.1s;
          white-space: nowrap;
        }
        .nav-cta:hover { background: #0f766e; }
        .nav-cta:active { transform: scale(0.97); }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nav-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
          color: #334155;
          transition: background 0.15s;
        }
        .nav-hamburger:hover { background: #f1f5f9; }
        @media (max-width: 767px) { .nav-hamburger { display: flex; align-items: center; } }
        @media (max-width: 480px) { .nav-cta { display: none; } }

        .mobile-menu {
          position: fixed;
          top: 68px;
          left: 0;
          right: 0;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid #f1f5f9;
          padding: 12px 1.5rem 20px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          transform-origin: top;
          transition: transform 0.2s ease, opacity 0.2s ease;
          transform: ${menuOpen ? "scaleY(1)" : "scaleY(0.95)"};
          opacity: ${menuOpen ? "1" : "0"};
          pointer-events: ${menuOpen ? "all" : "none"};
          z-index: 49;
          font-family: 'DM Sans', sans-serif;
        }
        .mobile-link {
          font-size: 15px;
          font-weight: 500;
          color: #334155;
          text-decoration: none;
          padding: 11px 14px;
          border-radius: 10px;
          transition: background 0.15s, color 0.15s;
        }
        .mobile-link:hover { background: #f8fafc; color: #0d9488; }
        .mobile-link.active { color: #0d9488; background: #f0fdf9; }
        .mobile-cta {
          margin-top: 10px;
          background: #0d9488;
          color: #fff;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 12px;
          border-radius: 12px;
          transition: background 0.15s;
        }
        .mobile-cta:hover { background: #0f766e; }
      `}</style>

      <header className="nav-root">
        <div className="nav-inner">
          {/* Logo */}
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 8 8.2 9.3 9.2 10.2C9.1 11.4 8.5 14.5 7 17C6 18.9 6.5 21 8.5 21.5C10 21.9 11 20.5 12 19C13 20.5 14 21.9 15.5 21.5C17.5 21 18 18.9 17 17C15.5 14.5 14.9 11.4 14.8 10.2C15.8 9.3 16.5 8 16.5 6.5C16.5 4 14.5 2 12 2Z" fill="white" fillOpacity="0.95"/>
              </svg>
            </div>
            <div>
              <div className="nav-logo-wordmark">EverWhite</div>
              <div className="nav-logo-sub">Dental Clinic</div>
            </div>
          </a>

          {/* Desktop links */}
          <nav className="nav-links">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-link${active === l.href ? " active" : ""}`}
                onClick={() => setActive(l.href)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <button className="nav-cta">Book Appointment</button>
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className="mobile-menu">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`mobile-link${active === l.href ? " active" : ""}`}
            onClick={() => { setActive(l.href); setMenuOpen(false); }}
          >
            {l.label}
          </a>
        ))}
        <button className="mobile-cta" onClick={() => setMenuOpen(false)}>
          Book Appointment
        </button>
      </div>
    </>
  );
}