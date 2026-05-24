export default function TrustBar() {
  const stats = [
    {
      value: "4.9",
      suffix: "★",
      label: "Google Reviews",
      sub: "120+ verified ratings",
    },
    {
      value: "15",
      suffix: "+",
      label: "Years Experience",
      sub: "Serving the community",
    },
    {
      value: "5,000",
      suffix: "+",
      label: "Patients Treated",
      sub: "And counting",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Cormorant+Garamond:wght@500&display=swap');

        .tb-section {
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
          padding: 0 24px;
          font-family: 'DM Sans', sans-serif;
        }

        .tb-inner {
          max-width: 1160px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        @media (max-width: 560px) {
          .tb-inner { grid-template-columns: 1fr; }
          .tb-item:not(:last-child) { border-bottom: 1px solid #e2e8f0; border-right: none; }
        }

        .tb-item {
          padding: 40px 32px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: background 0.2s;
        }

        .tb-item:not(:last-child) {
          border-right: 1px solid #e2e8f0;
        }

        .tb-item:hover { background: #f8fafc; }

        .tb-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: #f0fdf9;
          border: 1px solid #ccfbf1;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #0d9488;
        }

        .tb-text { flex: 1; }

        .tb-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 36px;
          font-weight: 500;
          color: #0f172a;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .tb-value span {
          font-size: 22px;
          color: #0d9488;
          letter-spacing: 0;
        }

        .tb-label {
          font-size: 13px;
          font-weight: 500;
          color: #0f172a;
          margin-top: 6px;
        }

        .tb-sub {
          font-size: 11px;
          color: #94a3b8;
          margin-top: 2px;
          letter-spacing: 0.02em;
        }
      `}</style>

      <section className="tb-section">
        <div className="tb-inner">

          {/* Google Reviews */}
          <div className="tb-item">
            <div className="tb-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L11.9 7.6H17.8L13 11L14.9 16.6L10 13.2L5.1 16.6L7 11L2.2 7.6H8.1L10 2Z" fill="currentColor" fillOpacity="0.9"/>
              </svg>
            </div>
            <div className="tb-text">
              <div className="tb-value">4.9<span>★</span></div>
              <div className="tb-label">Google Reviews</div>
              <div className="tb-sub">120+ verified ratings</div>
            </div>
          </div>

          {/* Years Experience */}
          <div className="tb-item">
            <div className="tb-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M10 6V10.5L13 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="tb-text">
              <div className="tb-value">15<span>+</span></div>
              <div className="tb-label">Years Experience</div>
              <div className="tb-sub">Serving the community</div>
            </div>
          </div>

          {/* Patients Treated */}
          <div className="tb-item">
            <div className="tb-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M4 17C4 14.2 6.7 12 10 12C13.3 12 16 14.2 16 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                <circle cx="15" cy="6" r="2" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M17 13C18.2 13.6 19 14.7 19 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="tb-text">
              <div className="tb-value">5,000<span>+</span></div>
              <div className="tb-label">Patients Treated</div>
              <div className="tb-sub">And counting</div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}