import Reveal from "../../components/Reveal";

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
          <Reveal as="p" className="about-lead" delay={80}>
            I’m Dwi Bagaskara, a full-stack developer based in Medan,
            Indonesia.
          </Reveal>

          <Reveal className="about-copy" delay={160}>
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
        </div>
      </div>
    </section>
  );
}
