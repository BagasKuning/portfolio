import Reveal from "../../components/Reveal";

const roles = [
  {
    dates: "Nov 2024 — Now",
    role: "Software Engineer",
    company: "SupportSeller",
    description:
      "Developing and maintaining production SaaS features across frontend and backend, including browser automation, platform integrations, account management, and application data.",
    current: true,
  },
  {
    dates: "Feb 2024 — Apr 2024",
    role: "Software Development Intern",
    company: "PT. Metaversal Teknologi Digital",
    description: "Professional internship experience in software development.",
  },
  {
    dates: "Nov 2023 — Feb 2024",
    role: "Software Development Intern",
    company: "Nino911",
    description: "Professional internship experience in software development.",
  },
];

export default function Experience() {
  return (
    <section className="section section-tight" id="experience">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="kicker">03 — Experience</p>
            <h2 className="section-title">
              Learning through
              <br />
              <em>real products.</em>
            </h2>
          </div>
        </Reveal>

        <ul className="row-list">
          {roles.map((item, index) => (
            <Reveal as="li" key={item.company} delay={index * 70}>
              <article className="row-link experience-row">
                <span className="row-label">{item.dates}</span>
                <span className="row-title">
                  {item.role}
                  <small>{item.company}</small>
                </span>
                <span className="row-desc">{item.description}</span>
                <span className="row-cta">
                  {item.current ? <span className="badge">Current</span> : null}
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
