export default function Services() {
  const services = [
    {
      title: "General Check-up",
      desc: "Comprehensive exams to catch small issues before they become big ones. We check teeth, gums, bite, and overall oral health.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M11 3C7.13 3 4 6.13 4 10C4 13.87 7.13 17 11 17C14.87 17 18 13.87 18 10C18 6.13 14.87 3 11 3Z" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M8 10L10.5 12.5L14.5 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M11 17V20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Teeth Cleaning",
      desc: "Professional scaling and polishing to remove tartar and plaque that regular brushing misses. Leaves your mouth feeling fresh.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M5 17C5 14 7 12 9 11C11 10 12 8 12 6C12 4.5 11 3 9.5 3C8 3 7 4 7 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M9 11C11 11 14 12 15.5 14.5C17 17 16 20 14 20C12 20 11.5 18 10 18C8.5 18 8 20 6 20C4 20 3 17 4.5 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Teeth Whitening",
      desc: "In-office whitening treatment that lifts stains from coffee, tea, and age — giving you noticeably brighter results in a single visit.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M11 3V5M11 17V19M3 11H5M17 11H19M5.64 5.64L7.05 7.05M14.95 14.95L16.36 16.36M5.64 16.36L7.05 14.95M14.95 7.05L16.36 5.64" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Fillings & Restorations",
      desc: "Tooth-coloured composite fillings that blend seamlessly. We restore damaged or decayed teeth so they look and function naturally.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M4 9H18M9 9V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Root Canal Treatment",
      desc: "Modern root canal therapy is virtually painless. We remove infected tissue, relieve pain, and save teeth that might otherwise need extraction.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M8 4H14C14 4 16 4 16 7C16 10 14 10 14 10H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M11 10L13 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M8 4L10 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Orthodontics",
      desc: "Traditional braces and clear aligner options for teens and adults. We straighten teeth gradually, comfortably, and with lasting results.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="3" y="8" width="16" height="6" rx="3" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M7 8V14M11 8V14M15 8V14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M7 11H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Dental Implants",
      desc: "Permanent, natural-looking tooth replacements anchored directly into the jawbone. The gold standard for missing teeth — built to last decades.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M11 3V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M8 6L11 3L14 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="6" y="13" width="10" height="6" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        </svg>
      ),
    },
    {
      title: "Emergency Care",
      desc: "Knocked-out tooth, severe pain, or a broken crown — we keep same-day slots available for patients who need us urgently.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M11 7V11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <circle cx="11" cy="14.5" r="0.8" fill="currentColor"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@400;500&display=swap');

        .sv-section {
          background: #fff;
          padding: 100px 24px;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── Header ── */
        .sv-header {
          max-width: 560px;
          margin: 0 auto 64px;
          text-align: center;
          opacity: 0;
          animation: sv-rise 0.5s ease forwards;
        }

        .sv-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0d9488;
          margin-bottom: 20px;
        }

        .sv-eyebrow::before,
        .sv-eyebrow::after {
          content: '';
          display: block;
          width: 24px;
          height: 1.5px;
          background: currentColor;
          border-radius: 2px;
        }

        .sv-heading {
          font-family: 'Lora', serif;
          font-size: clamp(28px, 3.5vw, 40px);
          font-weight: 400;
          line-height: 1.25;
          color: #0f172a;
          margin: 0 0 16px;
          letter-spacing: -0.01em;
        }

        .sv-heading em {
          font-style: italic;
          color: #0d9488;
        }

        .sv-subhead {
          font-size: 15px;
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }

        /* ── Grid ── */
        .sv-grid {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: #e2e8f0;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          overflow: hidden;
          opacity: 0;
          animation: sv-rise 0.55s ease 0.12s forwards;
        }

        /* ── Card ── */
        .sv-card {
          background: #fff;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: background 0.2s;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
        }

        .sv-card::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 28px;
          right: 28px;
          height: 2px;
          background: #0d9488;
          border-radius: 2px 2px 0 0;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }

        .sv-card:hover {
          background: #f8fafc;
        }

        .sv-card:hover::after {
          transform: scaleX(1);
        }

        .sv-card:hover .sv-icon {
          background: #ccfbf1;
          border-color: #99f6e4;
          color: #0d9488;
        }

        .sv-card:hover .sv-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* Icon */
        .sv-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: #f0fdf9;
          border: 1px solid #ccfbf1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0d9488;
          flex-shrink: 0;
          transition: background 0.2s, border-color 0.2s;
        }

        .sv-card-title {
          font-family: 'Lora', serif;
          font-size: 16px;
          font-weight: 500;
          color: #0f172a;
          line-height: 1.3;
        }

        .sv-card-desc {
          font-size: 13px;
          color: #64748b;
          line-height: 1.65;
          flex: 1;
        }

        /* Arrow CTA */
        .sv-arrow {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 500;
          color: #0d9488;
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s, transform 0.2s;
          margin-top: 4px;
        }

        /* ── CTA strip ── */
        .sv-cta {
          max-width: 1120px;
          margin: 40px auto 0;
          text-align: center;
          opacity: 0;
          animation: sv-rise 0.5s ease 0.24s forwards;
        }

        .sv-cta p {
          font-size: 14px;
          color: #94a3b8;
          margin: 0 0 16px;
        }

        .sv-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0d9488;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          padding: 13px 28px;
          border-radius: 10px;
          text-decoration: none;
          transition: background 0.18s, box-shadow 0.18s, transform 0.12s;
          letter-spacing: 0.01em;
        }

        .sv-cta-btn:hover {
          background: #0f766e;
          box-shadow: 0 4px 16px rgba(13, 148, 136, 0.28);
        }

        .sv-cta-btn:active {
          transform: scale(0.985);
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .sv-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 720px) {
          .sv-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .sv-card {
            padding: 24px 20px;
          }
        }

        @media (max-width: 460px) {
          .sv-section {
            padding: 64px 16px;
          }

          .sv-grid {
            grid-template-columns: 1fr;
            border-radius: 16px;
          }

          .sv-header {
            margin-bottom: 44px;
          }
        }

        @keyframes sv-rise {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="services" className="sv-section" aria-labelledby="services-heading">

        {/* Header */}
        <div className="sv-header">
          <div className="sv-eyebrow">What we offer</div>
          <h2 id="services-heading" className="sv-heading">
            Everything your smile <em>needs</em>
          </h2>
          <p className="sv-subhead">
            From routine check-ups to full restorations, we handle it all under one roof,
            so you never need a referral for the basics.
          </p>
        </div>

        {/* Cards */}
        <ul className="sv-grid" role="list">
          {services.map(({ title, desc, icon }) => (
            <li key={title} className="sv-card">
              <div className="sv-icon">{icon}</div>
              <div className="sv-card-title">{title}</div>
              <p className="sv-card-desc">{desc}</p>
              <a href="#contact" className="sv-arrow" aria-label={`Book ${title}`}>
                Book now
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA strip */}
        <div className="sv-cta">
          <p>Not sure which service you need? We're happy to advise.</p>
          <a href="#contact" className="sv-cta-btn">
            Book a free consultation
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

      </section>
    </>
  );
}