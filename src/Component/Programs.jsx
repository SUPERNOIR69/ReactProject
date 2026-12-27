import { useState } from "react";
import { useContent } from "../context/ContentContext";
import { safeHref } from "../lib/url";
import Picture from "../components/Picture";
function Programs() {
  const { programs } = useContent();
  const [level, setLevel] = useState("All");

  const filteredPrograms =
    level === "All"
      ? programs
      : programs.filter((program) => program.level === level);

  return (
    <main className="min-h-screen bg-bg px-6 py-24 text-fg">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <section>
          <p className="font-bold uppercase tracking-[0.3em] text-accent-text">
            Training Programs
          </p>

          <h1 className="mt-3 text-5xl font-black uppercase sm:text-7xl">
            Programs
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Follow structured training programs designed to help you build
            strength, learn new skills and progress consistently.
          </p>
        </section>

        {/* Filters */}
        <section className="mt-12 flex flex-wrap gap-3">
          {["All", "Beginner", "Intermediate", "Advanced"].map((item) => (
            <button
              key={item}
              onClick={() => setLevel(item)}
              className={`rounded-full px-6 py-3 font-bold transition ${
                level === item
                  ? "bg-accent text-accent-fg"
                  : "bg-surface text-muted hover:text-fg"
              }`}
            >
              {item}
            </button>
          ))}
        </section>

        {/* Programs */}
        <section className="mt-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
              />
            ))}
          </div>
        </section>

        {/* Coming Soon */}
        <section className="mt-20 rounded-3xl border border-line bg-surface px-6 py-16 text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
            More Programs Coming Soon
          </p>

          <h2 className="mt-4 text-4xl font-black uppercase">
            Keep Training
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-subtle">
            New training programs will be added regularly to help you
            continue progressing.
          </p>
        </section>

      </div>
    </main>
  );
}

function ProgramCard({ program }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-2 hover:border-accent/50">

      {/* Cover */}
      <div className="relative h-72 overflow-hidden bg-surface-2">

        <Picture
          src={program.image}
          alt={program.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-5 top-5 rounded-full bg-accent px-4 py-2 text-xs font-black uppercase text-accent-fg">
          {program.level}
        </div>

      </div>

      {/* Content */}
      <div className="p-7">

        <h2 className="text-2xl font-black uppercase">
          {program.title}
        </h2>

        <p className="mt-4 min-h-20 text-sm leading-relaxed text-subtle">
          {program.description}
        </p>

        {/* Information */}
        <div className="mt-6 grid grid-cols-2 gap-3">

          <div className="rounded-xl bg-surface-2 p-4">
            <p className="text-xs uppercase tracking-wider text-subtle">
              Duration
            </p>

            <p className="mt-1 font-bold">
              {program.duration}
            </p>
          </div>

          <div className="rounded-xl bg-surface-2 p-4">
            <p className="text-xs uppercase tracking-wider text-subtle">
              Training
            </p>

            <p className="mt-1 font-bold">
              {program.days}
            </p>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">

          {safeHref(program.pdf) ? (
            <>
              <a
                href={safeHref(program.pdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-accent px-4 py-3 text-center text-sm font-black uppercase text-accent-fg transition hover:bg-accent-hover"
              >
                View PDF
              </a>

              <a
                href={safeHref(program.pdf)}
                download
                aria-label={`Download ${program.title} PDF`}
                className="rounded-full border border-line px-5 py-3 text-sm font-bold text-muted transition hover:border-accent hover:text-accent-text"
              >
                ↓
              </a>
            </>
          ) : (
            <span className="flex-1 cursor-not-allowed rounded-full bg-surface-2 px-4 py-3 text-center text-sm font-black uppercase text-subtle">
              PDF coming soon
            </span>
          )}

        </div>

      </div>
    </article>
  );
}

export default Programs;