import Seo from "../components/Seo.jsx";

export function QualitySection({ asPage = false }) {
  return (
    <section id="quality" className="section reveal">
      <div className="container">
        {asPage ? <h1>Quality and inspection</h1> : <h2>Quality and inspection</h2>}
        <p className="muted">
          Every order is checked against the customer drawing before dispatch using calibrated
          micrometers, bore gauges, height gauges, and surface plates.
        </p>
        <ul className="ticks">
          <li>Inspection of critical dimensions: bore, outside diameter, length, head</li>
          <li>Hardness check after heat treatment</li>
          <li>Inspection report available on request</li>
        </ul>
      </div>
    </section>
  );
}

export default function Quality() {
  return (
    <>
      <Seo
        title="Quality and Inspection | SPREXX Manufacturing"
        description="How SPREXX Manufacturing inspects drill bushes and jig components for dimensional accuracy before dispatch."
      />
      <QualitySection asPage />
    </>
  );
}
