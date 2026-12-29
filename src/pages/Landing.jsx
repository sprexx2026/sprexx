import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { PRODUCTS } from "../data.js";
import { LANDING_PAGES } from "../landingPages.js";

export default function Landing({ page: pageProp }) {
  const params = useParams();
  const page = pageProp || LANDING_PAGES.find((p) => p.slug === params.slug);
  if (!page) return null;

  const products = page.productSlugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter(Boolean);
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <>
      <Seo title={page.title} description={page.description} />

      <section className="section">
        <div className="container narrow landing-hero">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.h1}</h1>
          {page.intro.map((t) => (
            <p key={t} className="lead">{t}</p>
          ))}
          <div className="btn-row">
            <Link to="/contact" className="btn">Request a quote</Link>
            <Link to="/products" className="btn btn-ghost">All products</Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>{page.specsTitle}</h2>
          <table className="spec landing-spec">
            <tbody>
              {page.specs.map(([k, v]) => (
                <tr key={k}><th>{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Related products</h2>
          <div className="grid">
            {products.map((p) => (
              <Link key={p.slug} to={`/products/${p.slug}`} className="card landing-card">
                <h3>{p.name}</h3>
                <p>{p.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <h2>{page.pointsTitle}</h2>
          <ul className="ticks">
            {page.points.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>Frequently asked questions</h2>
          <div className="faq">
            {page.faqs.map(([q, a]) => (
              <div key={q} className="faq-item">
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <Link to="/contact" className="btn">Send your drawing</Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <h2>More from SPREXX Manufacturing</h2>
          <ul className="ticks landing-links">
            {others.map((o) => (
              <li key={o.slug}><Link to={`/${o.slug}`}>{o.nav}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
