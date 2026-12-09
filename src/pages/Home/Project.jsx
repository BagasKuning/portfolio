import { useState } from "react";
import ccornerPreview from "../../assets/practice/ccorner.jpg";
import dashviewPreview from "../../assets/practice/dashview.jpg";
import drivedealPreview from "../../assets/practice/drivedeal.jpg";
import rlestatePreview from "../../assets/practice/rlestate.jpg";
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
    preview: ccornerPreview,
  },
  {
    title: "DashView",
    label: "Dashboard concept",
    description:
      "An interactive dashboard with charts, data tables, search, and responsive themes.",
    link: "https://dashhvieww.netlify.app",
    preview: dashviewPreview,
  },
  {
    title: "DriveDeal",
    label: "Rental search site",
    description:
      "A car rental search experience with vehicle listings and detailed information.",
    link: "https://drivedeal.netlify.app",
    preview: drivedealPreview,
  },
  {
    title: "Rlestate",
    label: "Property listings",
    description: "A real estate site for browsing homes by location and price.",
    link: "https://rlestate.netlify.app",
    preview: rlestatePreview,
  },
];

export default function Project() {
  // `index` outlives `open` so the last image stays in place while the
  // preview fades out, instead of blanking mid-transition.
  const [preview, setPreview] = useState({ index: 0, open: false });
  // Returns the current object when nothing changes so React skips the
  // re-render; this runs on every mousemove over a row.
  const openPreview = (index) =>
    setPreview((current) =>
      current.open && current.index === index ? current : { index, open: true },
    );
  const closePreview = () =>
    setPreview((current) => ({ ...current, open: false }));

  return (
    <section className="section section-work" id="work">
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
            Practice projects taught me to build. Production taught me
            everything after that.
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
              <a
                href="https://supportseller.com"
                target="_blank"
                rel="noreferrer"
              >
                <em>Supportseller</em>
              </a>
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
            <ul className="contribution-list">
              {contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="practice">
          <Reveal className="practice-head">
            <div>
              <p className="kicker">Early builds</p>
              <h3 className="serif-heading">
                <em>Earlier practice projects.</em>
              </h3>
            </div>
            <p>Where it started, before my first role.</p>
          </Reveal>

          <div
            className={`practice-list ${preview.open ? "is-previewing" : ""}`}
          >
            <ul className="row-list" onMouseLeave={closePreview}>
              {practiceProjects.map((project, index) => (
                <Reveal as="li" key={project.title} delay={index * 70}>
                  <a
                    className={`practice-row ${
                      preview.open && preview.index === index ? "is-active" : ""
                    }`}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    // mousemove, not mouseenter: after a click opens the
                    // project in a new tab, blur closes the preview and the
                    // pointer is still on the row when the visitor returns,
                    // so no mouseenter would fire to bring it back.
                    onMouseMove={() => openPreview(index)}
                    // Keyboard focus only. A clicked link regains focus when
                    // the tab is refocused, which would reopen the preview
                    // with the pointer somewhere else.
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        openPreview(index);
                      }
                    }}
                    onBlur={closePreview}
                  >
                    <span className="practice-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="practice-title">{project.title}</span>
                    <span className="row-label">{project.label}</span>
                    <span className="row-desc">{project.description}</span>
                    <span className="practice-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
            <div className="practice-preview" aria-hidden="true">
              {practiceProjects.map((project, index) => (
                <img
                  key={project.title}
                  className={preview.index === index ? "is-active" : ""}
                  src={project.preview}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
