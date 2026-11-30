import { useEffect, useRef } from "react";

const headline = [
  { text: "Hi! I’m Dwi Bagaskara, a full-stack developer" },
  { text: "who turns product needs into software" },
  { text: "that holds up in production.", accent: true },
];

const stack = [
  "TypeScript",
  "Vue / Nuxt",
  "React",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "Puppeteer",
  "Chrome Extensions",
  "Docker",
];

export default function Hero() {
  const stageRef = useRef(null);

  // The spotlight follows the pointer. Written to CSS variables inside rAF
  // so React never re-renders on mouse move.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        stage.style.setProperty("--mx", `${x.toFixed(1)}%`);
        stage.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    };
    stage.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-glow" />
          <span className="hero-spot" />
          <span className="hero-grain" />
        </div>

        <div className="container hero-content">
          <p className="hero-eyebrow hero-fade" style={{ "--d": "0.2s" }}>
            <span className="live-dot" aria-hidden="true" />
            Software engineer at SupportSeller
            <span className="sep">·</span>
            <span className="dim">Medan, Indonesia</span>
          </p>

          <h1 className="hero-title">
            {headline.map((line, index) => (
              <span className="line-mask" key={line.text}>
                <span
                  className={`line ${line.accent ? "accent" : ""}`}
                  style={{ "--d": `${0.35 + index * 0.13}s` }}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

        </div>
      </div>

      <div className="stack-strip">
        <div className="stack-track" aria-label="Tech stack">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
