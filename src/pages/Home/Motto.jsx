import Reveal from "../../components/Reveal";

export default function Motto() {
  return (
    <section className="motto" aria-label="Engineering approach">
      <Reveal className="container motto-inner">
        <p className="mono-label">How I approach the work</p>
        <blockquote>
          “Understand the problem. Choose the simplest useful solution. Own it
          through production.”
        </blockquote>
        <p className="mono-label">A working principle, not a shortcut.</p>
      </Reveal>
    </section>
  );
}
