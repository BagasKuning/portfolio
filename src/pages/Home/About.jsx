import Reveal from "../../components/Reveal";

const capabilities = [
  {
    number: "01",
    title: "Frontend",
    items: "React · Vue.js · Nuxt 3 · React Native · Tailwind CSS",
  },
  {
    number: "02",
    title: "Backend & data",
    items: "Node.js · Express.js · REST APIs · Prisma · PostgreSQL · Redis",
  },
  {
    number: "03",
    title: "Automation & integrations",
    items: "Chrome Extensions · Browser APIs · Puppeteer · Third-party APIs",
  },
  {
    number: "04",
    title: "Languages & tools",
    items: "JavaScript · TypeScript · SQL · Git · Docker · Linux · Vite",
  },
];

export default function About() {
  return (
    <section className="section section-snug-bottom" id="about">
      <div className="container">
        <Reveal>
          <p className="kicker">01 — About me</p>
          <h2 className="section-title">
            Engineering with the whole
            <br />
            product <em>in mind.</em>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy" delay={80}>
            <p className="about-lead">
              I’m Dwi Bagaskara, a full-stack developer based in Medan,
              Indonesia.
            </p>
            <p>
              I enjoy understanding how a product works, finding the practical
              problem to solve, and carrying a feature from its first
              requirement through implementation and production. My day-to-day
              work crosses frontend, backend, databases, and integrations.
            </p>
            <p>
              I value clear, maintainable solutions that fit the product need.
              I’m continuing to deepen my engineering fundamentals while
              building useful software with a team.
            </p>
          </Reveal>

          <Reveal className="card toolkit" delay={160}>
            <div className="card-head">
              <span className="accent">Working toolkit</span>
              <span>Practical experience across</span>
            </div>
            <ul className="toolkit-list">
              {capabilities.map((item) => (
                <li key={item.number}>
                  <span className="num">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.items}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
