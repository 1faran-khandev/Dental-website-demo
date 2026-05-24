export default function CTA() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap');

        .cta-section {
          background: #ffffff;
          padding: 32px 24px 120px;
          font-family: 'DM Sans', sans-serif;
        }

        .cta-card {
          max-width: 1160px;
          margin: 0 auto;
          background: #0d9488;
          border-radius: 24px;
          padding: 80px 48px;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 48px;
          position: relative;
          overflow: hidden;
        }

        .cta-card::before {
          content: '';
          position: absolute;
          top: -120px;
          right: -80px;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          pointer-events: none;
        }

        .cta-card::after {
          content: '';
          position: absolute;
          bottom: -160px;
          left: 30%;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
          pointer-events: none;
        }

        @media (max-width: 720px) {
          .cta-card {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 56px 32px;
            gap: 32px;
          }
          .cta-actions { align-items: center; }
        }

        .cta-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .cta-eyebrow-line {
          width: 24px;
          height: 1px;
          background: rgba(255,255,255,0.4);
        }

        .cta-eyebrow-text {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
        }

        .cta-h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 4.5vw, 54px);
          font-weight: 500;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -0.01em;
          margin: 0 0 16px;
        }

        .cta-h2 em {
          font-style: italic;
          color: rgba(255,255,255,0.75);
        }

        .cta-desc {
          font-size: 15px;
          color: rgba(255,255,255,0.65);
          line-height: 1.7;
          margin: 0;
          max-width: 480px;
        }

        .cta-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;
          flex-shrink: 0;
          position: relative;
          z-index: 1;
        }

        .cta-btn-primary {
          background: #ffffff;
          color: #0d9488;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: 100px;
          white-space: nowrap;
          transition: transform 0.15s, box-shadow 0.15s;
          letter-spacing: 0.01em;
        }

        .cta-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }

        .cta-btn-primary:active { transform: scale(0.98); }

        .cta-btn-secondary {
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255,255,255,0.6);
          padding: 0;
          transition: color 0.15s;
          display: flex;
          align-items: center;
          gap: 6px;
          letter-spacing: 0.01em;
        }

        .cta-btn-secondary:hover { color: rgba(255,255,255,0.9); }

        .cta-availability {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 4px;
        }

        .cta-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #5eead4;
          flex-shrink: 0;
          box-shadow: 0 0 0 2px rgba(94,234,212,0.25);
        }

        .cta-avail-text {
          font-size: 12px;
          color: rgba(255,255,255,0.55);
          letter-spacing: 0.02em;
        }
      `}</style>

      <section className="cta-section">
        <div className="cta-card">

          {/* Left: copy */}
          <div>
            <div className="cta-eyebrow">
              <div className="cta-eyebrow-line" />
              <span className="cta-eyebrow-text">Get Started</span>
            </div>
            <h2 className="cta-h2">
              Ready for a <em>healthier</em>,<br />
              more confident smile?
            </h2>
            <p className="cta-desc">
              Join over 5,000 patients who trust EverWhite for honest,
              comfortable care — from routine check-ups to full smile design.
            </p>
            <div className="cta-availability" style={{ marginTop: 20 }}>
              <div className="cta-dot" />
              <span className="cta-avail-text">Same-day emergency slots available</span>
            </div>
          </div>

          {/* Right: actions */}
          <div className="cta-actions">
            <button className="cta-btn-primary">Book Appointment</button>
            <button className="cta-btn-secondary">
              Call 204-636-2320
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

        </div>
      </section>
    </>
  );
}