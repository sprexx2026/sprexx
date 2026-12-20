import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { ProductsSection } from "./Products.jsx";
import { OperationsSection } from "./Operations.jsx";

const TRUST_ITEMS = [
  {
    label: "15+ Years",
    sub: "Industry Experience",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Precision",
    sub: "Engineering",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    label: "Consistent",
    sub: "Quality",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20" />
      </svg>
    ),
  },
  {
    label: "Reliable",
    sub: "Delivery",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="6" width="14" height="10" rx="2" />
        <path d="M15 9h4l4 4v3h-8V9z" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
      </svg>
    ),
  },
  {
    label: "Custom",
    sub: "Solutions",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

const SHOWCASE_ITEMS = [
  { name: "Head Press-Fit Drill Bushes", src: "/images/showcase/showcase-1.png" },
  { name: "Press-Fit Drill Bushes", src: "/images/showcase/showcase-2.png" },
  { name: "Renewable Drill Bushes", src: "/images/showcase/showcase-5.png" },
  { name: "Slip-Fixed Renewable Bushes", src: "/images/showcase/showcase-6.png" },
  { name: "Serrated Drill Bushes", src: "/images/showcase/showcase-4.png" },
  { name: "Liner Bushes", src: "/images/showcase/showcase-7.png" },
  { name: "Round and Diamond Locating Pins", src: "/images/showcase/showcase-8.png" },
  { name: "DIN 179A Plain Drill Bushing", src: "/images/showcase/showcase-9.png" },
  { name: "DIN 172A Headed Drill Bushing", src: "/images/showcase/showcase-10.png" },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((i) => (i + 1) % SHOWCASE_ITEMS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Seo
        title="SPREXX Manufacturing Chennai | Drill Bush & Jig Bush Manufacturer in Ambattur"
        description="Bringing over 15 years of precision engineering expertise to the manufacture of high-quality drill bushes, jig bushes and custom tooling components from Ambattur, Chennai, India, supplying customers across India and worldwide."
      />
      <div className="hero-viewport">
        <section id="home" className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow">Precision Engineering</p>
              <h1 className="hero-title">
                Precision Drill Bush &amp; Jig Bush Manufacturer in{" "}
                <span className="hero-highlight">Chennai, India</span>
              </h1>

              <div className="hero-badge">
                <span className="hero-badge-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 4h-2V2H8v2H6a2 2 0 0 0-2 2v2a4 4 0 0 0 3 3.87A6 6 0 0 0 11 15.9V19H8v2h8v-2h-3v-3.1a6 6 0 0 0 4-4.03A4 4 0 0 0 20 8V6a2 2 0 0 0-2-2zM6 8V6h2v4.82A2 2 0 0 1 6 8zm12 0a2 2 0 0 1-2 2.82V6h2v2z" />
                  </svg>
                </span>
                <div className="hero-badge-text">
                  <div className="hero-badge-title">
                    <strong>15+ YEARS</strong> OF PRECISION ENGINEERING EXPERTISE
                  </div>
                  <p className="hero-badge-sub">
                    Our manufacturing leadership brings over 15 years of hands-on industry
                    experience in precision engineering and tooling components.
                  </p>
                </div>
              </div>

              <div className="hero-copy">
                <p>
                  SPREXX Manufacturing specialises in precision drill bushes, jig bushes and custom
                  tooling components, manufactured to customer drawings and specifications. From
                  standard configurations to customised solutions, we focus on dimensional accuracy,
                  consistent quality and reliable delivery.
                </p>
              </div>

              <p className="hero-tagline">
                precision. <span>Every part. Every time.</span>
              </p>

              <div className="btn-row">
                <Link to="/contact" className="btn">REQUEST A QUOTE →</Link>
                <Link to="/products" className="btn btn-outline-neon">EXPLORE OUR PRODUCTS →</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="strip">
          <div className="hero-container strip-grid">
            {TRUST_ITEMS.map((item) => (
              <div key={item.sub} className="strip-item">
                <span className="strip-icon" aria-hidden="true">{item.icon}</span>
                <div className="strip-text">
                  <strong>{item.label}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="showcase-strip">
        <div className="showcase-grid">
          {[...SHOWCASE_ITEMS, ...SHOWCASE_ITEMS].map((item, idx) => {
            const isDup = idx >= SHOWCASE_ITEMS.length;
            return (
              <Link
                key={`${item.name}-${idx}`}
                to="/products"
                className={`showcase-card${!isDup && idx === activeSlide ? " is-active" : ""}${isDup ? " showcase-dup" : ""}`}
              >
                <div className="showcase-media">
                  <img src={item.src} alt={item.name} className="showcase-img" />
                </div>
                <span className="showcase-label">
                  <span className="showcase-label-text">{item.name}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <ProductsSection />
      <OperationsSection />
    </>
  );
}
