import Reveal from "../../components/Reveal";

const contributions = [
  "Full-stack product features",
  "Browser automation and Chrome extensions",
  "Backend integrations with platform APIs",
  "Subscription and account management",
  "Database structures and migrations",
];

const practiceProjects = [
  {
    title: "CCORNER",
    label: "Hospitality website",
    description:
      "A cafe website designed to present its atmosphere, food, and drinks.",
    link: "https://ccorner.netlify.app",
  },
  {
    title: "DashView",
    label: "Dashboard concept",
    description:
      "An interactive dashboard with charts, data tables, search, and responsive themes.",
    link: "https://dashhvieww.netlify.app",
  },
  {
    title: "DriveDeal",
    label: "Rental search site",
    description:
      "A car rental search experience with vehicle listings and detailed information.",
    link: "https://drivedeal.netlify.app",
  },
  {
    title: "Rlestate",
    label: "Property listings",
    description:
      "A real estate website for browsing property listings and details.",
    link: "https://rlestate.netlify.app",
  },
];

export default function Project() {
  return (
    <section className="section section-tight" id="work">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="kicker">02 — Selected work · 2024—now</p>
            <h2 className="section-title">
              Software shaped
              <br />
              <em>around people.</em>
            </h2>
          </div>
          <p className="section-summary">
            Product features and independent builds, approached with the same
            question: what does this need to do for the person using it?
          </p>
        </Reveal>

        <Reveal className="card featured" delay={80}>
          <div className="featured-main">
            <div className="featured-tags">
              <span className="badge">
                <span className="badge-dot" aria-hidden="true" /> Current
                product
              </span>
              <span className="mono-label">SaaS / Seller tools</span>
            </div>
            <p className="mono-label">SupportSeller · Software Engineer</p>
            <h3 className="featured-title">Tiksender</h3>
            <p className="featured-desc">
              A SaaS product for TikTok Shop and Shopee seller workflows,
              helping sellers discover, connect with, and manage creator
              partnerships.
            </p>
            <ul className="chip-row">
              <li>Frontend</li>
              <li>Backend</li>
              <li>Integrations</li>
              <li>Product engineering</li>
            </ul>
            <p className="mono-label faint">
              Company product · Details kept high level
            </p>
          </div>
          <div className="featured-side">
            <p className="kicker">My contribution</p>
            <ul className="arrow-list">
              {contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="curiosity">
          <div>
            <p className="kicker">— Technical curiosity</p>
            <h3 className="serif-heading">
              <em>Always exploring how things work.</em>
            </h3>
          </div>
          <p>
            From understanding unfamiliar systems to navigating technical
            constraints, I enjoy exploring different areas of engineering and
            turning what I learn into practical implementations.
          </p>
        </Reveal>

        <div className="practice">
          <Reveal className="practice-head">
            <div>
              <p className="kicker">Early builds · 2024</p>
              <h3>Earlier practice projects</h3>
            </div>
            <p>
              Smaller independent builds, from before professional product
              work, made to learn by making.
            </p>
          </Reveal>

          <ul className="row-list">
            {practiceProjects.map((project, index) => (
              <Reveal as="li" key={project.title} delay={index * 70}>
                <a
                  className="row-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="row-title">{project.title}</span>
                  <span className="row-label">{project.label}</span>
                  <span className="row-desc">{project.description}</span>
                  <span className="row-cta">
                    Visit <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
