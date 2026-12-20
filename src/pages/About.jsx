import Seo from "../components/Seo.jsx";

const PILLARS = [
  { title: "Accuracy", text: "Every dimension held strictly to your drawing." },
  { title: "Quality", text: "Checked and verified before every part leaves us." },
  { title: "Consistency", text: "Repeatable precision from the first piece to the last." },
  { title: "Growth", text: "Reliable supply that scales alongside your production." },
];

export function AboutSection({ asPage = false }) {
  return (
    <section id="about" className="section alt reveal">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">Precision Engineering</p>
          {asPage ? (
            <h1>About SPRE<span className="x-blue">X</span><span className="x-pink">X</span></h1>
          ) : (
            <h2>About SPRE<span className="x-blue">X</span><span className="x-pink">X</span></h2>
          )}
          <p className="lead">
            SPREXX Manufacturing is a precision engineering company based in Ambattur, Chennai, Tamil Nadu.
            We manufacture drill bushes and jig bushes, including plain, headed, slip fixed,
            bullet nose, standard, and customized bushes made to customer drawings.
          </p>
          <p className="muted">
            We serve tooling manufacturers, automotive component makers, jig and fixture builders,
            and industrial engineering companies across India and all over the world.
          </p>
        </div>
        <div className="about-pillars">
          {PILLARS.map((item) => (
            <div key={item.title} className="card about-pillar-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <Seo
        title="About SPREXX Manufacturing | Precision Engineering in Ambattur, Chennai"
        description="SPREXX Manufacturing is a precision engineering company in Chennai making drill bushes and jig bushes for tooling and automotive customers in India and worldwide."
      />
      <AboutSection asPage />
    </>
  );
}
