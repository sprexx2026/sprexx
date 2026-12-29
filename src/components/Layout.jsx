import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { COMPANY } from "../data.js";
import { LANDING_PAGES } from "../landingPages.js";

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="SPREXX Manufacturing home">
      <span className="logo-main">
        SPRE<span className="x-blue">X</span>
        <span className="x-pink">X</span>
      </span>
      <span className="logo-sub">MANUFACTURING</span>
    </Link>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);

  const links = [
    ["/", "Home"],
    ["/about", "About"],
    ["/products", "Products"],
    ["/operations", "Our Operations"],
    ["/capabilities", "Capabilities"],
    ["/quality", "Quality"],
    ["/contact", "Contact"],
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [location.pathname]);

  return (
    <>
      <header className="site-header">
        <div className="header-row">
          <Logo />
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
          <nav className={open ? "nav open" : "nav"}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={close}>
                {label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-sm nav-mobile-cta" onClick={close}>
              Get a quote
            </Link>
          </nav>
          <Link to="/contact" className="btn btn-sm header-cta" onClick={close}>
            Get a quote
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
        {location.pathname !== "/contact" && !location.pathname.startsWith("/products/") && (
          <section className="cta-banner-wrap">
            <div className="container">
              <div className="cta-banner">
                <h2>WE&apos;RE WAITING TO HELP YOU</h2>
                <Link to="/contact" className="cta-banner-btn">
                  CONTACT US TODAY
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Logo />
            <p className="muted">{COMPANY.tagline}</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>{COMPANY.address}</p>
            <p>{COMPANY.phone}</p>
            <p>{COMPANY.phone2}</p>
            <p>{COMPANY.email}</p>
            <p>{COMPANY.gst}</p>
          </div>
          <div>
            <h4>Products</h4>
            <p><Link to="/products/plain-bushes">Plain bushes</Link></p>
            <p><Link to="/products/headed-bushes">Headed bushes</Link></p>
            <p><Link to="/products/slip-fixed-bushes">Slip fixed bushes</Link></p>
            <p><Link to="/products/customized-bushes">Customized bushes</Link></p>
          </div>
          <div>
            <h4>Popular</h4>
            {LANDING_PAGES.slice(0, 4).map((p) => (
              <p key={p.slug}><Link to={`/${p.slug}`}>{p.nav}</Link></p>
            ))}
          </div>
        </div>
        <div className="container copyright">
          © {new Date().getFullYear()} {COMPANY.name}. Drill bush manufacturer in Chennai.
        </div>
      </footer>
    </>
  );
}
