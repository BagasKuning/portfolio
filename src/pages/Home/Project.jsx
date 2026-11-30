import Reveal from "../../components/Reveal";

const contributions = [
  "End-to-end features, UI to database",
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
      "A real estate site for browsing homes by location and price.",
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
              Shipping, and
              <br />
              <em>learning as I go.</em>
            </h2>
          </div>
          <p className="section-summary">
            One question behind everything I build: what does this need to do
            for the person using it?
          </p>
        </Reveal>

        <Reveal className="featured" delay={80}>
          <div className="featured-main">
            <div className="featured-tags">
              <span className="badge">
                <span className="badge-dot" aria-hidden="true" /> Current
              </span>
              <span className="mono-label">SaaS / Seller tools</span>
            </div>
            <h3 className="featured-title">
              <em>Tiksender</em>
            </h3>
            <p className="featured-desc">
              A SaaS product for TikTok Shop and Shopee seller workflows,
              helping sellers discover, connect with, and manage creator
              partnerships.
            </p>
            <p className="mono-label faint">
              Company work · Details kept high level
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
            <p className="kicker">Technical curiosity</p>
            <h3 className="serif-heading">
              <em>Always exploring how things work.</em>
            </h3>
          </div>
          <p>
            I like getting under the hood of unfamiliar tools and systems, then
            using what I learn in what I build.
          </p>
        </Reveal>

        <div className="practice">
          <Reveal className="practice-head">
            <div>
              <p className="kicker">Early builds · 2024</p>
              <h3 className="serif-heading">
                <em>Earlier practice projects.</em>
              </h3>
            </div>
            <p>
              Where it started, before my first role.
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
