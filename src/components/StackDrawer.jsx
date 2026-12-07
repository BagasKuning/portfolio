import { useRef } from "react";

const groups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "SQL"] },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vue.js", "Nuxt.js", "Tailwind CSS"],
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Express", "PostgreSQL", "MySQL", "Prisma", "Redis"],
  },
  {
    title: "Automation",
    items: ["Puppeteer", "Chrome Extensions (MV3)", "Chrome DevTools"],
  },
  { title: "Mobile", items: ["React Native", "Expo"] },
  { title: "Tooling", items: ["Docker", "Git", "GitHub"] },
];

// A native modal <dialog> supplies the focus trap, Escape to close, an inert
// page behind it and focus return to the trigger, so none of that is
// hand-rolled here.
export default function StackDrawer() {
  const dialogRef = useRef(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className="pill-button pill-button-outline"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        Stack
      </button>

      <dialog
        ref={dialogRef}
        className="stack-drawer"
        aria-labelledby="stack-drawer-title"
        // The dialog element has no padding, so a click whose target is the
        // dialog itself can only have landed on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="stack-drawer-inner">
          <header className="stack-drawer-head">
            <div>
              <p className="kicker">Stack</p>
              <h2 className="serif-heading" id="stack-drawer-title">
                <em>What I build with.</em>
              </h2>
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={close}
              aria-label="Close stack panel"
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </header>

          <div className="stack-drawer-body">
            {groups.map((group, index) => (
              <section
                className="stack-group"
                key={group.title}
                style={{ "--i": index }}
              >
                <h3 className="stack-group-title">{group.title}</h3>
                <ul className="stack-chips">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="stack-drawer-note">
            The tools I reach for most. Picking up a new one is part of the
            job.
          </p>
        </div>
      </dialog>
    </>
  );
}
