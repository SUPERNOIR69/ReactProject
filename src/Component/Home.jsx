import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";
import Picture from "../components/Picture";
function Home() {
  const { exercises } = useContent();
  const featured = exercises.filter((e) => e.featured).slice(0, 4);
  const cards = featured.length ? featured : exercises.slice(0, 4);
  return (
    <div className="min-h-screen bg-bg text-fg">
      
     

      
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,color-mix(in_oklab,var(--accent)_15%,transparent),transparent_35%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="mb-5 font-bold uppercase tracking-[0.3em] text-accent-text">
              Bodyweight Training
            </p>

            <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
              Master
              <br />
              Your
              <br />
              <span className="text-accent-text">Body.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Build strength, control and impressive calisthenics skills.
              Follow structured workouts and become stronger one rep at a
              time.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/exercises"
                className="rounded-full bg-accent px-7 py-4 font-black uppercase tracking-wide text-accent-fg transition hover:scale-105 hover:bg-accent-hover"
              >
                Start Training
              </Link>

              <Link
                to="/programs"
                className="rounded-full border border-fg/20 px-7 py-4 font-bold uppercase tracking-wide transition hover:border-accent hover:text-accent-text"
              >
                Explore Programs
              </Link>
            </div>
          </div>

          <div className="relative hidden h-150 lg:block">
            <div className="absolute right-0 top-1/2 h-125 w-125 -translate-y-1/2 rounded-full border border-accent/20" />
            <div className="absolute right-12 top-1/2 h-100 w-100 -translate-y-1/2 rounded-full border border-accent/20" />

            <div className="absolute right-20 top-1/2 flex h-87.5 w-87.5 -translate-y-1/2 items-center justify-center rounded-full bg-accent/10">
              <div className="text-center">
                <p className="text-7xl font-black text-accent-text">∞</p>
                <p className="mt-2 font-bold uppercase tracking-widest text-muted">
                  Progress
                </p>
              </div>
            </div>

            <div className="absolute right-0 top-20 rounded-2xl border border-line bg-fg/5 p-5 backdrop-blur">
              <p className="text-sm text-muted">Current Level</p>
              <p className="mt-1 text-2xl font-black">BEAST MODE</p>
            </div>

            <div className="absolute bottom-20 left-10 rounded-2xl border border-line bg-fg/5 p-5 backdrop-blur">
              <p className="text-sm text-muted">Weekly Goal</p>
              <p className="mt-1 text-2xl font-black text-accent-text">4 / 5</p>
            </div>
          </div>
        </div>
      </section>

     
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          <div className="border-r border-line px-6 py-10 text-center">
            <p className="text-4xl font-black text-accent-text">50+</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-subtle">
              Exercises
            </p>
          </div>

          <div className="border-r border-line px-6 py-10 text-center">
            <p className="text-4xl font-black text-accent-text">15+</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-subtle">
              Programs
            </p>
          </div>

          <div className="border-r border-line px-6 py-10 text-center">
            <p className="text-4xl font-black text-accent-text">3</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-subtle">
              Skill Levels
            </p>
          </div>

          <div className="px-6 py-10 text-center">
            <p className="text-4xl font-black text-accent-text">∞</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-subtle">
              Possibilities
            </p>
          </div>
        </div>
      </section>

      
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
              Train Smarter
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase sm:text-5xl">
              Build Your Skills
            </h2>
          </div>

          <Link
            to="/exercises"
            className="font-bold text-muted transition hover:text-accent-text"
          >
            View all exercises →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      </section>

     
      <section className="bg-accent px-6 py-24 text-accent-fg">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-bold uppercase tracking-[0.25em]">
                Your Journey
              </p>

              <h2 className="mt-4 text-5xl font-black uppercase leading-none sm:text-7xl">
                Strength.
                <br />
                Control.
                <br />
                Freedom.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-relaxed">
                Calisthenics isn't just about getting stronger. It's about
                controlling your body and mastering skills that once seemed
                impossible.
              </p>

              <div className="mt-8 space-y-5">
                <Feature
                  number="01"
                  title="Build Strength"
                  text="Progress through structured bodyweight exercises."
                />

                <Feature
                  number="02"
                  title="Learn Skills"
                  text="Work toward handstands, muscle-ups, planche and more."
                />

                <Feature
                  number="03"
                  title="Track Progress"
                  text="Monitor your workouts and stay consistent."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="px-6 py-24 text-center">
        <p className="font-bold uppercase tracking-[0.3em] text-accent-text">
          Your transformation starts here
        </p>

        <h2 className="mx-auto mt-5 max-w-4xl text-5xl font-black uppercase sm:text-7xl">
          Ready to become stronger?
        </h2>

        <Link
          to="/programs"
          className="mt-10 inline-block rounded-full bg-accent px-8 py-4 font-black uppercase tracking-wide text-accent-fg transition hover:scale-105 hover:bg-accent-hover"
        >
          Start Your Journey
        </Link>
      </section>

      
      <footer className="border-t border-line px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-subtle md:flex-row">
          <p>© 2026 CALI HUB</p>

          <p>Built for bodyweight athletes.</p>
        </div>
      </footer>
    </div>
  );
}

function ExerciseCard({ exercise }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-2 hover:border-accent/50">
      <div className="flex h-56 items-center justify-center bg-surface-2">
        <Picture src={exercise.image} alt={exercise.name} className="h-full w-full object-cover" />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
            {exercise.category}
          </span>

          <span className="text-xs text-subtle">{exercise.level}</span>
        </div>

        <h3 className="mt-3 text-2xl font-black">{exercise.name}</h3>

        <Link
          to={`/exercises/${exercise.id}`}
          className="mt-5 inline-block font-bold text-muted transition hover:text-accent-text"
        >
          View exercise →
        </Link>
      </div>
    </div>
  );
}

function Feature({ number, title, text }) {
  return (
    <div className="flex gap-5 border-b border-accent-fg/20 pb-5">
      <span className="font-black">{number}</span>

      <div>
        <h3 className="font-black uppercase">{title}</h3>
        <p className="mt-1 text-sm opacity-70">{text}</p>
      </div>
    </div>
  );
}

export default Home;