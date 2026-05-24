export default function TrustBar() {
  const stats = [
    {
      value: "4.9",
      suffix: "★",
      label: "Google Reviews",
      sub: "120+ verified ratings",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 2L11.9 7.6H17.8L13 11L14.9 16.6L10 13.2L5.1 16.6L7 11L2.2 7.6H8.1L10 2Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </svg>
      ),
    },
    {
      value: "15",
      suffix: "+",
      label: "Years Experience",
      sub: "Serving the community",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M10 6V10.5L13 12.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      value: "5,000",
      suffix: "+",
      label: "Patients Treated",
      sub: "And counting",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M4 17C4 14.2 6.7 12 10 12C13.3 12 16 14.2 16 17"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="15" cy="6" r="2" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M17 13C18.2 13.6 19 14.7 19 16"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      ),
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

        .tb-item {
          padding: 40px 32px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: background 0.2s;
          opacity: 0;
          transform: translateY(10px);
          animation: tb-fade-in 0.45s ease forwards;
        }

        .tb-item:nth-child(1) { animation-delay: 0s; }
        .tb-item:nth-child(2) { animation-delay: 0.1s; }
        .tb-item:nth-child(3) { animation-delay: 0.2s; }

        @keyframes tb-fade-in {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .tb-item:not(:last-child) {
          border-right: 1px solid #e2e8f0;
        }

        .tb-item:hover {
          background: #f8fafc;
        }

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
          transition: background 0.2s, border-color 0.2s;
        }

        .tb-item:hover .tb-icon {
          background: #ccfbf1;
          border-color: #99f6e4;
        }

        .tb-text {
          flex: 1;
          min-width: 0;
        }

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

        @media (max-width: 640px) {
          .tb-inner {
            grid-template-columns: 1fr;
          }

          .tb-item {
            padding: 28px 20px;
          }

          .tb-item:not(:last-child) {
            border-right: none;
            border-bottom: 1px solid #e2e8f0;
          }

          .tb-icon {
            width: 40px;
            height: 40px;
          }

          .tb-value {
            font-size: 30px;
          }

          .tb-value span {
            font-size: 18px;
          }
        }
      `}</style>

      <section className="tb-section" aria-label="Practice highlights">
        <div className="tb-inner">
          {stats.map(({ value, suffix, label, sub, icon }) => (
            <div className="tb-item" key={label}>
              <div className="tb-icon">{icon}</div>
              <div className="tb-text">
                <div className="tb-value" aria-label={`${value}${suffix}`}>
                  {value}
                  <span aria-hidden="true">{suffix}</span>
                </div>
                <div className="tb-label">{label}</div>
                <div className="tb-sub">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}