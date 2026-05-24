import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    "General Check-up",
    "Teeth Cleaning",
    "Teeth Whitening",
    "Fillings & Restorations",
    "Root Canal Treatment",
    "Orthodontics / Braces",
    "Dental Implants",
    "Other",
  ];

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: wire to backend / email service
    setSubmitted(true);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@400;500&display=swap');

        .ct-section {
          background: #fafaf8;
          padding: 100px 24px;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        /* ── Header ── */
        .ct-header {
          max-width: 560px;
          margin: 0 auto 64px;
          text-align: center;
          opacity: 0;
          animation: ct-rise 0.5s ease forwards;
        }

        .ct-eyebrow {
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

        .ct-eyebrow::before,
        .ct-eyebrow::after {
          content: '';
          display: block;
          width: 24px;
          height: 1.5px;
          background: currentColor;
          border-radius: 2px;
        }

        .ct-heading {
          font-family: 'Lora', serif;
          font-size: clamp(28px, 3.5vw, 40px);
          font-weight: 400;
          line-height: 1.25;
          color: #0f172a;
          margin: 0 0 16px;
          letter-spacing: -0.01em;
        }

        .ct-heading em {
          font-style: italic;
          color: #0d9488;
        }

        .ct-subhead {
          font-size: 15px;
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }

        /* ── Two-column layout ── */
        .ct-inner {
          max-width: 1080px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 48px;
          align-items: start;
          opacity: 0;
          animation: ct-rise 0.55s ease 0.12s forwards;
        }

        /* ── Form card ── */
        .ct-form-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 4px 20px 4px 20px;
          padding: 40px;
        }

        .ct-form-title {
          font-family: 'Lora', serif;
          font-size: 18px;
          font-weight: 500;
          color: #0f172a;
          margin: 0 0 28px;
        }

        .ct-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .ct-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }

        .ct-field:last-of-type {
          margin-bottom: 0;
        }

        .ct-label {
          font-size: 12px;
          font-weight: 500;
          color: #374151;
          letter-spacing: 0.02em;
        }

        .ct-label span {
          color: #0d9488;
          margin-left: 2px;
        }

        .ct-input,
        .ct-select,
        .ct-textarea {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #0f172a;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 11px 14px;
          outline: none;
          transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
          width: 100%;
          box-sizing: border-box;
          -webkit-appearance: none;
        }

        .ct-input::placeholder,
        .ct-textarea::placeholder {
          color: #94a3b8;
        }

        .ct-input:focus,
        .ct-select:focus,
        .ct-textarea:focus {
          border-color: #0d9488;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.12);
        }

        .ct-select {
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 36px;
        }

        .ct-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .ct-submit {
          margin-top: 24px;
          width: 100%;
          padding: 14px;
          background: #0d9488;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.18s, transform 0.12s, box-shadow 0.18s;
          letter-spacing: 0.01em;
        }

        .ct-submit:hover {
          background: #0f766e;
          box-shadow: 0 4px 16px rgba(13, 148, 136, 0.28);
        }

        .ct-submit:active {
          transform: scale(0.985);
        }

        /* ── Success state ── */
        .ct-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 60px 40px;
          gap: 16px;
        }

        .ct-success-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: #f0fdf9;
          border: 1px solid #ccfbf1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0d9488;
        }

        .ct-success h3 {
          font-family: 'Lora', serif;
          font-size: 22px;
          font-weight: 400;
          color: #0f172a;
          margin: 0;
        }

        .ct-success p {
          font-size: 14px;
          color: #64748b;
          line-height: 1.6;
          margin: 0;
          max-width: 280px;
        }

        /* ── Sidebar ── */
        .ct-sidebar {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        /* Map */
        .ct-map {
          border-radius: 4px 18px 4px 18px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          aspect-ratio: 4 / 3;
          background: #e2e8f0;
          position: relative;
        }

        .ct-map iframe {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
        }

        /* Info card */
        .ct-info-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .ct-info-row {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px 0;
          border-bottom: 1px solid #f1f5f9;
        }

        .ct-info-row:first-child { padding-top: 0; }
        .ct-info-row:last-child { border-bottom: none; padding-bottom: 0; }

        .ct-info-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: #f0fdf9;
          border: 1px solid #ccfbf1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0d9488;
          flex-shrink: 0;
        }

        .ct-info-label {
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #94a3b8;
          margin-bottom: 3px;
        }

        .ct-info-value {
          font-size: 14px;
          font-weight: 500;
          color: #0f172a;
          line-height: 1.5;
        }

        .ct-info-value a {
          color: inherit;
          text-decoration: none;
          transition: color 0.15s;
        }

        .ct-info-value a:hover { color: #0d9488; }

        /* ── Responsive ── */
        @media (max-width: 860px) {
          .ct-inner {
            grid-template-columns: 1fr;
          }

          .ct-sidebar {
            order: -1;
          }

          .ct-map {
            aspect-ratio: 16 / 7;
          }
        }

        @media (max-width: 560px) {
          .ct-section { padding: 64px 16px; }
          .ct-form-card { padding: 28px 20px; }
          .ct-grid-2 { grid-template-columns: 1fr; }
          .ct-header { margin-bottom: 44px; }
        }

        @keyframes ct-rise {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="contact" className="ct-section" aria-labelledby="contact-heading">

        {/* ── Header ── */}
        <div className="ct-header">
          <div className="ct-eyebrow">Book an Appointment</div>
          <h2 id="contact-heading" className="ct-heading">
            Let's get you <em>scheduled</em>
          </h2>
          <p className="ct-subhead">
            Fill in the form and we'll confirm your appointment within one business day.
            Prefer to call? We're always happy to chat.
          </p>
        </div>

        {/* ── Body ── */}
        <div className="ct-inner">

          {/* Form */}
          <div className="ct-form-card">
            {submitted ? (
              <div className="ct-success" role="alert">
                <div className="ct-success-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M4 11.5L8.5 16L18 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Request received!</h3>
                <p>We'll be in touch within one business day to confirm your appointment.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className="ct-form-title">Your details</p>

                <div className="ct-grid-2">
                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-name">
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="ct-name"
                      className="ct-input"
                      type="text"
                      name="name"
                      placeholder="Sarah Ahmed"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>

                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-phone">
                      Phone <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="ct-phone"
                      className="ct-input"
                      type="tel"
                      name="phone"
                      placeholder="+1 (204) 555-0000"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-email">Email</label>
                  <input
                    id="ct-email"
                    className="ct-input"
                    type="email"
                    name="email"
                    placeholder="sarah@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-service">
                    Service needed <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="ct-service"
                    className="ct-select"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select a service…</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-message">Additional notes</label>
                  <textarea
                    id="ct-message"
                    className="ct-textarea"
                    name="message"
                    placeholder="Anything we should know before your visit — allergies, anxiety, specific concerns…"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="ct-submit">
                  Request Appointment →
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="ct-sidebar">

            <div className="ct-map" aria-label="Clinic location on map">
              <iframe
                title="Clinic location"
                src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d10000.0!2d-101.8758708!3d54.7655492!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sca!4v1"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact details */}
            <div className="ct-info-card">

              <div className="ct-info-row">
                <div className="ct-info-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.5 10.5 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.3"/>
                    <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
                  </svg>
                </div>
                <div>
                  <div className="ct-info-label">Address</div>
                  <div className="ct-info-value">
                    36 Main Street, Erickson<br />MB R0J 0P0, Canada
                  </div>
                </div>
              </div>

              <div className="ct-info-row">
                <div className="ct-info-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 3C3 3 5 2.5 5.5 4.5C6 6.5 4.5 6.5 5 8C5.5 9.5 7.5 11.5 9 12C10.5 12.5 10.5 11 12.5 11.5C14.5 12 14 14 14 14C14 14 12 15 10 13C8 11 5 8 4 6C3 4 3 3 3 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="ct-info-label">Phone</div>
                  <div className="ct-info-value">
                    <a href="tel:+12045550000">+1 (204) 555-0000</a>
                  </div>
                </div>
              </div>

              <div className="ct-info-row">
                <div className="ct-info-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M1.5 5.5L8 9.5L14.5 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="ct-info-label">Email</div>
                  <div className="ct-info-value">
                    <a href="mailto:hello@yourclinic.com">hello@yourclinic.com</a>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}