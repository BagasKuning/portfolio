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
              I like knowing why a feature exists before I build it, then
              carrying it from the first requirement all the way to release.
            </p>
            <p>
              Right now I’m working with a product team and still
              sharpening my fundamentals along the way.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
