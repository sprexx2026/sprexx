import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { PRODUCTS } from "../data.js";

export default function ProductDetail() {
  const { slug } = useParams();
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) {
    return (
      <section className="section">
        <div className="container narrow">
          <Seo title="Product not found | SPREXX Manufacturing" description="Product not found." />
          <h1>Product not found</h1>
          <Link to="/products" className="btn">Back to products</Link>
        </div>
      </section>
    );
  }
  return (
    <>
      <Seo
        title={
          slug === "headed-bushes" ? "DIN 172 Headed Drill Bushes Manufacturer in Chennai | SPREXX" 
        : slug === "plain-bushes"
        ? "DIN 179 Plain Drill Bushes Manufacturer in Chennai | SPREXX" 
        : slug === "slip-fixed-bushes" ? "DIN 173 Slip Fixed Drill Bushes Manufacturer in Chennai | SPREXX"
        : slug === "customized-bushes" 
        ? "Custom Drill Bushes & Jig Bushes Manufacturer in Chennai | SPREXX"
        : slug === "bullet-nose-bushes"
        ? "Bullet Nose Bushes Manufacturer in Chennai, India | SPREXX"
        : slug === "standard-bushes"
        ? "Standard Drill Bushes & Jig Bushes Manufacturer in Chennai | SPREXX"
        : slug === "slotted-bush"
        ? "Precision Slotted Bush Manufacturer in Chennai | SPREXX"
        : `${p.name} Manufacturer in Chennai | SPREXX Manufacturing `
        }
        description=
        {slug === "headed-bushes" ? "SPREXX Manufacturing produces precision DIN 172 headed drill bushes in Chennai, India, for drilling jigs and fixtures. Custom specification available."
        : slug === "plain-bushes"
        ? "SPREXX Manufacturing produces precision DIN 179 plain drill bushes in Chennai, India, for accurate drill guidance in jigs and fixtures. Standard and customized sizes available."
        : slug === "slip-fixed-bushes" 
        ? "SPREXX Manufacturing produces DIN 173 slip fixed drill bushes in Chennai, India, for drilling jigs and fixtures. Suitable for quick bush changeovers and customized tooling applications."
        : slug === "customized-bushes"
        ? "SPREXX Manufacturing produces customized precision drill bushes and jig bushes in Chennai, India. Special profiles, stepped diameters, grooves and non-standard bushes manufactured according to customer drawings."
        : slug === "bullet-nose-bushes"
        ? "SPREXX Manufacturing produces precision bullet nose bushes in Chennai, India, for fixture alignment, locating pins and automated tooling. Custom dimensions and chamfered or radius entry profile available."
        : slug === "standard-bushes"
          ? "SPREXX Manufacturing produces standard drill bushes and jig bushes in Chennai, India. Metric and imperial sizes for drilling fixtures, tool rooms and precision engineering applications. Custom sizes available."
        : slug === "slotted-bush"
        ? "SPREXX Manufacturing produces precision slotted and locking bushes in Chennai, India, for drilling jigs and anti-rotation slots available for industrial tooling applications."
        : '${p.short} Made in Ambattur, Chennai. Request a quote from SPREXX Manufacturing.'
        }
      />
      <section className="section product-detail-section">
        <div className="container">
          <p className="crumbs"><Link to="/products">Products</Link> / {p.name}</p>
          <div className="detail-grid">
            <div className="detail-media">
              <img className="product-detail-img" src={p.image} alt={p.name} />
            </div>
            <div className="detail-info">
              <h1>{p.name}</h1>
              <p className="lead detail-lead">{p.body}</p>
              <div className="detail-meta">
                <div>
                  <h2>Typical uses</h2>
                  <ul className="ticks">
                    {p.uses.map((u) => <li key={u}>{u}</li>)}
                  </ul>
                </div>
                <div>
                  <h2>Specifications</h2>
                  <table className="spec">
                    <tbody>
                      {p.specs.map(([k, v]) => (
                        <tr key={k}><th>{k}</th><td>{v}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <Link to="/contact" className="btn">Request a quote</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
