import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <Reveal>
          <p className="kicker">Have a product problem to solve?</p>
          <h2 className="footer-title">
            Let’s make it <em>work.</em>
          </h2>
        </Reveal>

        <a className="footer-email" href="mailto:dwibagaskara55@gmail.com">
          <span>dwibagaskara55@gmail.com</span>
          <span className="footer-email-icon" aria-hidden="true">
            ↗
          </span>
        </a>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dwi Bagaskara · Medan, Indonesia</span>
          <div className="footer-links">
            <a
              href="https://www.linkedin.com/in/dwi-bagaskara-181148264/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/BagasKuning/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a href="/cv_dwi-bagaskara.pdf" target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>
          <a className="back-to-top" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
