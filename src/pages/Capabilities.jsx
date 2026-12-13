import { useState, useEffect } from "react";
import Seo from "../components/Seo.jsx";

const CAPABILITY_CHARTS = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  src: `/images/capabilities/cap-${i + 1}.jpg`,
  alt: `SPREXX Manufacturing capability specification chart ${i + 1}`,
}));

export function CapabilitiesSection({ asPage = false }) {
  const [selected, setSelected] = useState(null);

  const openModal = (chart) => setSelected(chart);
  const closeModal = () => setSelected(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <section id="capabilities" className="section alt reveal">
        <div className="container">
          {asPage ? <h1>Capabilities</h1> : <h2>Capabilities</h2>}
          <p className="muted section-subhead first-subhead">Drill Bushings Dimension Catalogue</p>
          <div className="grid grid-4">
            {CAPABILITY_CHARTS.map((chart) => (
              <div
                key={chart.id}
                className="card product-card cap-card"
                onClick={() => openModal(chart)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(chart);
                  }
                }}
              >
                <div className="product-card-media cap-card-media">
                  <img className="product-card-img cap-card-img" src={chart.src} alt={chart.alt} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="lightbox" onClick={closeModal} role="dialog" aria-modal="true" aria-label="Capability chart viewer">
          <div className="lightbox-toolbar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lightbox-btn lightbox-close" onClick={closeModal} aria-label="Close viewer">✕</button>
          </div>
          <div className="lightbox-stage" onClick={closeModal}>
            <img
              src={selected.src}
              alt={selected.alt}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default function Capabilities() {
  return (
    <>
      <Seo
        title="Our Capabilities | SPREXX Manufacturing, Chennai"
        description="Dimension catalogues, ANSI, DIN, and IS standard bushing specifications and capabilities from SPREXX Manufacturing, Chennai."
      />
      <CapabilitiesSection asPage />
    </>
  );
}
