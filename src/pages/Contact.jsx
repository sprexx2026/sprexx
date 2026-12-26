import { useState } from "react";
import Seo from "../components/Seo.jsx";
import { COMPANY } from "../data.js";

export function ContactSection({ asPage = false }) {
  const [f, setF] = useState({ name: "", company: "", phone: "", email: "", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const text = () =>
    `Enquiry for SPREXX Manufacturing\nName: ${f.name}\nCompany: ${f.company}\nPhone: ${f.phone}\nEmail: ${f.email}\n\n${f.message}`;

  const sendWhatsApp = (e) => {
    e.preventDefault();
    window.open(`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text())}`, "_blank");
  };
  const sendEmail = () => {
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      "Enquiry from website"
    )}&body=${encodeURIComponent(text())}`;
  };

  return (
    <section id="contact" className="section alt reveal">
      <div className="container">
        <div className="contact-header">
          <p className="eyebrow">Get in touch</p>
          {asPage ? <h1>Contact us</h1> : <h2>Contact us</h2>}
          <p className="muted contact-intro">
            Share your drawing, sample details, or batch requirement and our team will respond promptly.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-item">
              <span className="contact-label">Address</span>
              <p>{COMPANY.address}</p>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone / WhatsApp</span>
              <p><a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}>{COMPANY.phone}</a></p>
              <p><a href={`tel:${COMPANY.phone2.replace(/\s+/g, "")}`}>{COMPANY.phone2}</a></p>
            </div>
            <div className="contact-item">
              <span className="contact-label">Email</span>
              <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
            </div>
            <div className="contact-item">
              <span className="contact-label">Registration</span>
              <p className="muted">{COMPANY.gst}</p>
            </div>
          </div>
          <form onSubmit={sendWhatsApp} className="card form contact-form-card">
            <div className="form-row">
              <label>Name<input required value={f.name} onChange={set("name")} /></label>
              <label>Company<input value={f.company} onChange={set("company")} /></label>
            </div>
            <div className="form-row">
              <label>Phone<input required value={f.phone} onChange={set("phone")} /></label>
              <label>Email<input type="email" value={f.email} onChange={set("email")} /></label>
            </div>
            <label className="form-grow">
              What do you need? (type, size, quantity, material)
              <textarea rows="4" required value={f.message} onChange={set("message")} />
            </label>
            <div className="btn-row">
              <button className="btn" type="submit">Send on WhatsApp</button>
              <button className="btn btn-ghost" type="button" onClick={sendEmail}>Send by email</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact SPREXX Manufacturing | Ambattur, Chennai"
        description="Send your drawing or enquiry for drill bushes and jig bushes to SPREXX Manufacturing, Ambattur, Chennai. We supply customers across India and worldwide."
      />
      <ContactSection asPage />
    </>
  );
}
