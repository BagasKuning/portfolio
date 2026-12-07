import { useEffect, useRef } from "react";

const NAME = "DWI BAGASKARA";

export default function Hero() {
  const artRef = useRef(null);

  // Two parallax inputs, both written to CSS variables inside rAF so React
  // never re-renders: the layers lean toward the pointer (--px/--py) and
  // sink at different speeds as the page scrolls (--sy). Scroll is the one
  // that reaches touch devices, where there is no hover.
  useEffect(() => {
    const art = artRef.current;
    if (!art) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    let pointerFrame = 0;
    let scrollFrame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        const rect = art.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        art.style.setProperty("--px", x.toFixed(3));
        art.style.setProperty("--py", y.toFixed(3));
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        // Nothing to draw once the painting has scrolled out of view.
        if (art.getBoundingClientRect().bottom < 0) return;
        art.style.setProperty("--sy", Math.round(window.scrollY));
      });
    };
    art.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    // Covers a reload that restores a scrolled position.
    onScroll();
    return () => {
      cancelAnimationFrame(pointerFrame);
      cancelAnimationFrame(scrollFrame);
      art.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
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

        <figure className="hero-art hero-fade" style={{ "--d": "1.05s" }}>
          <div className="art-canvas" ref={artRef} aria-hidden="true">
            <span className="art-layer art-sky" />
            <span className="art-layer art-sun" />
            <span className="art-layer art-cloud" />
            <span className="art-layer art-stroke" />
            <span className="art-layer art-hill-back" />
            <span className="art-layer art-hill-mid" />
            <span className="art-layer art-hill-front" />
            <span className="art-grain" />
          </div>
          <figcaption>
            <span>CSS on screen, 2026</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
