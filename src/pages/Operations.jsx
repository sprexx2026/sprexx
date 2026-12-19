import Seo from "../components/Seo.jsx";

const OPERATIONS = [
  "Turning",
  "Milling",
  "Honing",
  "Cylindrical Grinding",
];

const OP_IMAGES = [
  { src: "/images/operations/operation1.jpeg", alt: "Cylindrical grinding operation" },
  { src: "/images/operations/operation2.jpeg", alt: "Precision honing operation" },
  { src: "/images/operations/operation3.jpeg", alt: "CNC turning operation" },
];

export function OperationsSection({ asPage = false }) {
  return (
    <section id="operations" className="section alt reveal">
      <div className="container op-grid">
        <div>
          {asPage ? <h1>Our Operations</h1> : <h2>Our Operations</h2>}
          <p className="muted">We are specialist in Operations including:</p>
          <ul className="ticks op-list">
            {OPERATIONS.map((op) => (
              <li key={op}>{op}</li>
            ))}
          </ul>
        </div>
        <div className="op-gallery">
          {OP_IMAGES.map((img) => (
            <div key={img.src} className="op-photo-wrap">
              <img className="op-photo" src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Operations() {
  return (
    <>
      <Seo
        title="Our Operations | SPREXX Manufacturing, Chennai"
        description="We are specialist in Operations including Turning, Milling, Honing, and Cylindrical Grinding at SPREXX Manufacturing, Chennai."
      />
      <OperationsSection asPage />
    </>
  );
}

