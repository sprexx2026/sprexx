import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { BUSHING_PRODUCTS, PIN_PRODUCTS, JOB_WORK_PRODUCTS } from "../data.js";

export function ProductsSection({ asPage = false }) {
  return (
    <section id="products" className="section reveal">
      <div className="container">
        {asPage ? <h1>Our Products</h1> : <h2>Our Products</h2>}
        <p className="muted section-subhead first-subhead">Standard &amp; Non-Standard Bushings</p>
        <div className="grid grid-4">
          {BUSHING_PRODUCTS.map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="card product-card">
              <div className="product-card-media">
                <img className="product-card-img" src={p.image} alt={p.name} />
              </div>
              <div className="product-card-body">
                <h3>{p.name}</h3>
                <span className="more">View details →</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="muted section-subhead">Dowel Pins &amp; Locating Pins</p>
        <div className="grid grid-4">
          {PIN_PRODUCTS.map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="card product-card">
              <div className="product-card-media">
                <img className="product-card-img" src={p.image} alt={p.name} />
              </div>
              <div className="product-card-body">
                <h3>{p.name}</h3>
                <span className="more">View details →</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="muted section-subhead">GRINDING &amp; HONING JOB WORKS</p>
        <div className="grid grid-4 job-work-grid">
          {JOB_WORK_PRODUCTS.map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="card product-card">
              <div className="product-card-media">
                <img className="product-card-img" src={p.image} alt={p.name} />
              </div>
              <div className="product-card-body">
                <h3>{p.name}</h3>
                <span className="more">View details →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Products() {
  return (
    <>
      <Seo
        title="Precision Bush Manufacturers in Chennai | Drill & Jig Bushes | SPREXX"
        description="SPREXX Manufacturing produces precision drill bushes, jig bushes, headed bushes, plain bushes, slip bushes, customized bushes, bullet nose bushes, dowel pins and locating pins, in Chennai, India. Explore our products and request a quotation."
      />
      <ProductsSection asPage />
    </>
  );
}
