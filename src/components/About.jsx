import dentistImg from "../assets/Dentist.jpg";

export default function About() {
  const pillars = [
    {
      label: "Honest advice",
      body: "We explain every option clearly and never recommend treatment you don't need.",
    },
    {
      label: "No-rush appointments",
      body: "Every visit is paced around your comfort, not the next slot on the calendar.",
    },
    {
      label: "Long-term relationship",
      body: "We remember your history, your anxieties, and what matters to you.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@400;500&display=swap');

        .ab-section {
          background: #fafaf8;
          padding: 100px 24px;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .ab-inner {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        /* ── Image column ── */
        .ab-media {
          position: relative;
        }

        .ab-img-wrap {
          position: relative;
          border-radius: 4px 24px 4px 24px;
          overflow: hidden;
          aspect-ratio: 4 / 5;
          max-height: 520px;
        }

        .ab-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform 0.6s ease;
        }

        .ab-img-wrap:hover img {
          transform: scale(1.03);
        }

        /* teal overlay strip */
        .ab-img-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            transparent 55%,
            rgba(13, 148, 136, 0.18) 100%
          );
          pointer-events: none;
        }

        /* floating badge */
        .ab-badge {
          position: absolute;
          bottom: -20px;
          right: -20px;
          background: #0d9488;
          color: #fff;
          border-radius: 16px;
          padding: 18px 22px;
          font-family: 'Lora', serif;
          font-size: 13px;
          line-height: 1.5;
          max-width: 168px;
          box-shadow: 0 8px 28px rgba(13, 148, 136, 0.28);
        }

        .ab-badge strong {
          display: block;
          font-size: 28px;
          font-weight: 500;
          line-height: 1;
          margin-bottom: 4px;
          letter-spacing: -0.02em;
        }

        /* decorative ring behind image */
        .ab-ring {
          position: absolute;
          top: -28px;
          left: -28px;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 1.5px dashed #0d9488;
          opacity: 0.25;
          pointer-events: none;
        }

        /* ── Text column ── */
        .ab-eyebrow {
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

        .ab-eyebrow::before {
          content: '';
          display: block;
          width: 24px;
          height: 1.5px;
          background: currentColor;
          border-radius: 2px;
        }

        .ab-heading {
          font-family: 'Lora', serif;
          font-size: clamp(30px, 3.5vw, 42px);
          font-weight: 400;
          line-height: 1.25;
          color: #0f172a;
          margin: 0 0 24px;
          letter-spacing: -0.01em;
        }

        .ab-heading em {
          font-style: italic;
          color: #0d9488;
        }

        .ab-lead {
          font-size: 15px;
          line-height: 1.75;
          color: #475569;
          margin: 0 0 40px;
          max-width: 480px;
        }

        /* pillars list */
        .ab-pillars {
          display: flex;
          flex-direction: column;
          gap: 0;
          border-top: 1px solid #e2e8f0;
        }

        .ab-pillar {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 16px;
          padding: 20px 0;
          border-bottom: 1px solid #e2e8f0;
          align-items: start;
        }

        .ab-pillar-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #0d9488;
          margin-top: 6px;
          flex-shrink: 0;
        }

        .ab-pillar-label {
          font-size: 13px;
          font-weight: 500;
          color: #0f172a;
          margin-bottom: 3px;
        }

        .ab-pillar-body {
          font-size: 13px;
          color: #64748b;
          line-height: 1.6;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .ab-section {
            padding: 64px 20px;
          }

          .ab-inner {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .ab-img-wrap {
            aspect-ratio: 16 / 9;
            max-height: 280px;
            border-radius: 4px 18px 4px 18px;
          }

          .ab-badge {
            bottom: -16px;
            right: -8px;
            padding: 14px 16px;
          }

          .ab-badge strong {
            font-size: 22px;
          }

          .ab-ring {
            display: none;
          }
        }

        /* ── Entrance animations ── */
        .ab-media,
        .ab-content {
          opacity: 0;
          transform: translateY(16px);
          animation: ab-rise 0.55s ease forwards;
        }

        .ab-content { animation-delay: 0.12s; }

        @keyframes ab-rise {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="about" className="ab-section" aria-labelledby="about-heading">
        <div className="ab-inner">

          {/* ── Image ── */}
          <div className="ab-media">
            <div className="ab-ring" aria-hidden="true" />
            <div className="ab-img-wrap">
              <img
                src={dentistImg}
                alt="Dentist consulting with a patient in a bright, welcoming clinic"
                width={800}
                height={1000}
              />
            </div>
            <div className="ab-badge" aria-label="15 years serving the community">
              <strong>15+</strong>
              Years caring for this community
            </div>
          </div>

          {/* ── Text ── */}
          <div className="ab-content">
            <span className="ab-eyebrow">Our approach</span>
            <h2 id="about-heading" className="ab-heading">
              Care that feels <em>personal</em>,<br />not clinical
            </h2>
            <p className="ab-lead">
              We explain everything clearly, avoid unnecessary treatments, and make sure
              every patient feels comfortable before we begin. Led by experienced dental
              professionals focused on long-term trust, not quick visits.
            </p>

            <ul className="ab-pillars" role="list">
              {pillars.map(({ label, body }) => (
                <li className="ab-pillar" key={label}>
                  <div className="ab-pillar-dot" aria-hidden="true" />
                  <div>
                    <div className="ab-pillar-label">{label}</div>
                    <div className="ab-pillar-body">{body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
    </>
  );
}