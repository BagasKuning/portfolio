import { useEffect, useRef } from "react";

const NAME = "DWI BAGASKARA";

export default function Hero() {
  const artRef = useRef(null);

  // The painting's layers drift slightly toward the pointer. Written to CSS
  // variables inside rAF so React never re-renders on mouse move.
  useEffect(() => {
    const art = artRef.current;
    if (!art) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = art.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        art.style.setProperty("--px", x.toFixed(3));
        art.style.setProperty("--py", y.toFixed(3));
      });
    };
    art.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      art.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <h1 className="hero-name" aria-label="Dwi Bagaskara">
          {NAME.split("").map((char, index) => (
            <span
              key={index}
              className={char === " " ? "name-gap" : "name-char"}
              style={{ "--i": index }}
              aria-hidden="true"
            >
              {char === " " ? " " : char}
            </span>
          ))}
        </h1>

        <div className="hero-meta hero-fade" style={{ "--d": "0.9s" }}>
          <p>
            <span className="live-dot" aria-hidden="true" />
            Software engineer at SupportSeller
          </p>
          <p className="hero-tagline">
            A full-stack developer who turns product needs into software{" "}
            <em>that holds up in production.</em>
          </p>
          <p className="hero-meta-end">Medan, Indonesia</p>
        </div>

        <figure className="hero-art hero-fade" style={{ "--d": "1.05s" }}>
          <div className="art-canvas" ref={artRef} aria-hidden="true">
            <span className="art-layer art-sky" />
            <span className="art-layer art-sun" />
            <span className="art-layer art-cloud" />
            <span className="art-layer art-hill-back" />
            <span className="art-layer art-hill-mid" />
            <span className="art-layer art-hill-front" />
            <span className="art-layer art-stroke" />
            <span className="art-grain" />
          </div>
          <figcaption>
            <span>Fig. 01 — Holding up in production</span>
            <span>CSS on screen, 2026</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
