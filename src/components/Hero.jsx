import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: "4,800+", label: "Patients treated" },
  { value: "18 yr", label: "In practice" },
  { value: "99%", label: "Would return" },
];

const TRUST_BADGES = [
  "NHS & Private",
  "Sedation available",
  "Interest-free plans",
];

function FloatingOrb({ style }) {
  return (
    <motion.div
      style={{ position: "absolute", borderRadius: "50%", pointerEvents: "none", ...style }}
      animate={{ y: [0, -18, 0], scale: [1, 1.04, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const headlineY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e) =>
      setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --sage: #4E7260;
          --sage-pale: #EEF4F1;
          --mist: #D0E1D8;
          --cream: #FAF8F4;
          --stone: #252523;
          --stone-mid: #6B6B69;
          --stone-soft: #9A9A98;
          --gold: #B0894F;
          --green-live: #5DAA78;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hs {
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          min-height: 100svh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: clamp(100px, 13vw, 152px) clamp(24px, 6vw, 88px) clamp(72px, 9vw, 112px);
        }

        /* Grain */
        .hs::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.032'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
        }

        .hs-grid {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1380px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(48px, 7vw, 104px);
          align-items: center;
        }

        @media (max-width: 860px) {
          .hs-grid { grid-template-columns: 1fr; }
          .hs-right { order: -1; }
        }

        /* ── LEFT ── */
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 30px;
        }
        .eyebrow-line { width: 30px; height: 1px; background: var(--gold); }
        .eyebrow-label {
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--gold);
        }

        h1.headline {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 300;
          font-size: clamp(38px, 5.2vw, 70px);
          line-height: 1.06;
          color: var(--stone);
        }
        h1.headline em {
          font-style: italic;
          color: var(--sage);
        }

        .subline {
          font-size: clamp(14.5px, 1.3vw, 16.5px);
          color: var(--stone-mid);
          line-height: 1.78;
          margin-top: 28px;
          max-width: 470px;
          font-weight: 300;
        }

        .cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          margin-top: 42px;
        }

        .btn-p {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          background: var(--sage);
          color: #fff;
          padding: 15px 32px;
          border-radius: 100px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.01em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 28px rgba(78,114,96,0.3);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-p::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0);
          transition: background 0.2s;
        }
        .btn-p:hover { transform: translateY(-2px); box-shadow: 0 10px 36px rgba(78,114,96,0.38); }
        .btn-p:hover::after { background: rgba(255,255,255,0.1); }

        .btn-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px; height: 38px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
          transition: transform 0.2s, background 0.2s;
        }
        .btn-p:hover .btn-arrow { transform: translateX(2px); background: rgba(255,255,255,0.25); }

        .btn-g {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 26px;
          border-radius: 100px;
          border: 1px solid rgba(37,37,35,0.16);
          color: var(--stone);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 400;
          text-decoration: none;
          background: transparent;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .btn-g:hover { border-color: var(--sage); background: var(--sage-pale); }

        .live-tag {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 26px;
          font-size: 12px;
          color: var(--stone-soft);
        }
        .live-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--green-live);
          box-shadow: 0 0 0 3px rgba(93,170,120,0.22);
          animation: live-pulse 2.4s ease-in-out infinite;
        }
        @keyframes live-pulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(93,170,120,0.22); }
          50%       { box-shadow: 0 0 0 7px rgba(93,170,120,0.07); }
        }

        .stats-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 32px;
          margin-top: 52px;
          padding-top: 36px;
          border-top: 1px solid rgba(37,37,35,0.07);
        }
        .stat-val {
          font-family: 'Cormorant Garamond', serif;
          font-size: 30px;
          font-weight: 400;
          color: var(--stone);
          line-height: 1;
        }
        .stat-lbl {
          font-size: 11px;
          color: var(--stone-soft);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          margin-top: 4px;
        }

        /* ── RIGHT ── */
        .hs-right { position: relative; }

        .img-frame {
          border-radius: 22px;
          overflow: hidden;
          aspect-ratio: 4 / 5;
          box-shadow: 0 40px 90px rgba(37,37,35,0.16), 0 4px 16px rgba(37,37,35,0.06);
        }
        .img-frame img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
        }
        .img-tint {
          position: absolute;
          inset: 0;
          background: linear-gradient(155deg, transparent 55%, rgba(78,114,96,0.16) 100%);
          pointer-events: none;
        }

        /* Floating cards */
        .fcard {
          position: absolute;
          background: rgba(250,248,244,0.9);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.85);
          border-radius: 16px;
          padding: 15px 20px;
          box-shadow: 0 8px 32px rgba(37,37,35,0.1);
        }

        .card-rating {
          bottom: -20px;
          left: -28px;
        }
        .stars { display: flex; gap: 3px; margin-bottom: 5px; }
        .star { color: var(--gold); font-size: 12px; }
        .r-val {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 400;
          color: var(--stone);
          line-height: 1;
        }
        .r-sub {
          font-size: 10px;
          color: var(--stone-soft);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-top: 3px;
        }

        .card-avail {
          top: 28px;
          right: -24px;
          display: flex;
          align-items: center;
          gap: 10px;
          white-space: nowrap;
        }
        .avail-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green-live); flex-shrink: 0; }
        .avail-strong { font-size: 13px; font-weight: 500; color: var(--stone); display: block; margin-bottom: 1px; }
        .avail-sub { font-size: 11.5px; color: var(--stone-mid); }

        .badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 32px;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 100px;
          background: var(--sage-pale);
          border: 1px solid var(--mist);
          font-size: 11.5px;
          color: var(--sage);
          font-weight: 500;
        }
        .badge-check { font-size: 10px; }
      `}</style>

      <section className="hs" ref={sectionRef}>
        <FloatingOrb
          style={{
            top: "-100px", right: "4%",
            width: "500px", height: "500px",
            background: "radial-gradient(circle at 40% 40%, rgba(78,114,96,0.12), transparent 68%)",
          }}
        />
        <FloatingOrb
          style={{
            bottom: "5%", left: "1%",
            width: "340px", height: "340px",
            background: "radial-gradient(circle, rgba(176,137,79,0.07), transparent 70%)",
          }}
        />

        <div className="hs-grid">

          {/* ── LEFT ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: headlineY }}
          >
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              <div className="eyebrow-line" />
              <span className="eyebrow-label">Family & Cosmetic Dentistry</span>
            </motion.div>

            <motion.h1
              className="headline"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              Gentle care for those who find the dentist{" "}
              <em>unsettling</em>
            </motion.h1>

            <motion.p
              className="subline"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Unhurried appointments, clear explanations at every step, and modern
              techniques chosen specifically to reduce anxiety, so you leave feeling
              better than when you arrived.
            </motion.p>

            <motion.div
              className="cta-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 }}
            >
              <a href="#book" className="btn-p">
                Book an appointment
                <span className="btn-arrow">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
              <a href="tel:+123456789" className="btn-g">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                Call the clinic
              </a>
            </motion.div>

            <motion.div
              className="live-tag"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.58 }}
            >
              <div className="live-dot" />
              Same-day emergency slots, call before noon
            </motion.div>

            <motion.div
              className="stats-strip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 + i * 0.09 }}
                >
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-lbl">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT ── */}
          <motion.div
            className="hs-right"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="img-frame"
              style={{ y: imageY }}
              animate={{ x: mousePos.x * -9, rotateY: mousePos.x * 1.5 }}
              transition={{ type: "spring", stiffness: 60, damping: 22 }}
              whileHover={{ scale: 1.013, transition: { duration: 0.5 } }}
            >
              <img
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=1600&auto=format&fit=crop"
                alt="Calm, modern dental clinic interior"
              />
              <div className="img-tint" />
            </motion.div>

            {/* Rating card */}
            <motion.div
              className="fcard card-rating"
              initial={{ opacity: 0, x: -16, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.75, duration: 0.7 }}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
            >
              <div className="stars">
                {[...Array(5)].map((_, i) => <span key={i} className="star">★</span>)}
              </div>
              <div className="r-val">4.97 / 5.0</div>
              <div className="r-sub">From 840+ reviews</div>
            </motion.div>

            {/* Availability card */}
            <motion.div
              className="fcard card-avail"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.88, duration: 0.7 }}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
            >
              <div className="avail-dot" />
              <div>
                <span className="avail-strong">Next available</span>
                <span className="avail-sub">Tomorrow, 10:30 am</span>
              </div>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              className="badge-row"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              {TRUST_BADGES.map((b) => (
                <span key={b} className="badge">
                  <span className="badge-check">✓</span>
                  {b}
                </span>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </section>
    </>
  );
}

export default Hero;