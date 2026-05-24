export default function Footer() {
  const links = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const contact = [
    {
      icon: (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
          <path d="M10 2C7.2 2 5 4.2 5 7C5 11 10 18 10 18C10 18 15 11 15 7C15 4.2 12.8 2 10 2Z" stroke="currentColor" strokeWidth="1.4"/>
          <circle cx="10" cy="7" r="2" stroke="currentColor" strokeWidth="1.4"/>
        </svg>
      ),
      text: "36 Main Street, Erickson, MB",
    },
    {
      icon: (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
          <path d="M4 4H16C17.1 4 18 4.9 18 6V14C18 15.1 17.1 16 16 16H4C2.9 16 2 15.1 2 14V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M18 6L10 11L2 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
      text: "hello@everwhitedental.ca",
    },
    {
      icon: (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
          <path d="M3 5C3 4.4 3.4 4 4 4H7L8.5 8L6.5 9.5C7.5 11.5 8.5 12.5 10.5 13.5L12 11.5L16 13V16C16 16.6 15.6 17 15 17C8.4 17 3 11.6 3 5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
        </svg>
      ),
      text: "204-636-2320",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Cormorant+Garamond:wght@500&display=swap');

        .ft-footer {
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          padding: 64px 24px 0;
          font-family: 'DM Sans', sans-serif;
        }

        .ft-inner {
          max-width: 1160px;
          margin: 0 auto;
        }

        .ft-top {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 56px;
          border-bottom: 1px solid #e2e8f0;
        }

        @media (max-width: 720px) {
          .ft-top { grid-template-columns: 1fr 1fr; }
          .ft-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 480px) {
          .ft-top { grid-template-columns: 1fr; }
        }

        .ft-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 16px;
          text-decoration: none;
        }
        .ft-logo-icon {
          width: 30px;
          height: 30px;
          border-radius: 7px;
          background: #0d9488;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ft-logo-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 17px;
          font-weight: 500;
          color: #0f172a;
          letter-spacing: -0.01em;
        }
        .ft-logo-sub {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #94a3b8;
          margin-top: 1px;
        }

        .ft-tagline {
          font-size: 14px;
          color: #475569;
          line-height: 1.7;
          max-width: 260px;
          margin: 0 0 24px;
        }

        .ft-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: #f0fdf9;
          border: 1px solid #ccfbf1;
          border-radius: 100px;
          padding: 5px 12px 5px 8px;
          font-size: 12px;
          font-weight: 500;
          color: #0d9488;
        }

        .ft-col-title {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #94a3b8;
          margin-bottom: 18px;
        }

        .ft-link {
          display: block;
          font-size: 14px;
          color: #475569;
          text-decoration: none;
          margin-bottom: 11px;
          transition: color 0.15s;
        }
        .ft-link:hover { color: #0d9488; }

        .ft-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 12px;
        }
        .ft-contact-icon {
          color: #0d9488;
          margin-top: 1px;
          flex-shrink: 0;
          opacity: 0.8;
        }
        .ft-contact-text {
          font-size: 13.5px;
          color: #475569;
          line-height: 1.5;
        }

        .ft-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 0;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ft-copy {
          font-size: 12px;
          color: #94a3b8;
        }

        .ft-bottom-links {
          display: flex;
          gap: 20px;
        }

        .ft-bottom-link {
          font-size: 12px;
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.15s;
        }
        .ft-bottom-link:hover { color: #0d9488; }
      `}</style>

      <footer className="ft-footer">
        <div className="ft-inner">
          <div className="ft-top">

            {/* Brand */}
            <div className="ft-brand">
              <a href="#" className="ft-logo">
                <div className="ft-logo-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 8 8.2 9.3 9.2 10.2C9.1 11.4 8.5 14.5 7 17C6 18.9 6.5 21 8.5 21.5C10 21.9 11 20.5 12 19C13 20.5 14 21.9 15.5 21.5C17.5 21 18 18.9 17 17C15.5 14.5 14.9 11.4 14.8 10.2C15.8 9.3 16.5 8 16.5 6.5C16.5 4 14.5 2 12 2Z" fill="white" fillOpacity="0.95"/>
                  </svg>
                </div>
                <div>
                  <div className="ft-logo-name">EverWhite</div>
                  <div className="ft-logo-sub">Dental Clinic</div>
                </div>
              </a>
              <p className="ft-tagline">
                Modern, patient-focused dental care designed around your comfort and confidence.
              </p>
              <div className="ft-badge">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="#0d9488">
                  <path d="M7 1L8.545 5.09H13L9.5 7.59L10.955 12L7 9.25L3.045 12L4.5 7.59L1 5.09H5.455L7 1Z"/>
                </svg>
                4.9 on Google · 120+ reviews
              </div>
            </div>

            {/* Nav links */}
            <div>
              <p className="ft-col-title">Navigation</p>
              {links.map((l) => (
                <a key={l.label} href={l.href} className="ft-link">{l.label}</a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <p className="ft-col-title">Contact</p>
              {contact.map((c, i) => (
                <div className="ft-contact-item" key={i}>
                  <span className="ft-contact-icon">{c.icon}</span>
                  <span className="ft-contact-text">{c.text}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Bottom bar */}
          <div className="ft-bottom">
            <span className="ft-copy">© 2025 EverWhite Dental Clinic. All rights reserved.</span>
            <div className="ft-bottom-links">
              <a href="#" className="ft-bottom-link">Privacy Policy</a>
              <a href="#" className="ft-bottom-link">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}