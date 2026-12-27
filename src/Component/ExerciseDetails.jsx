import { Link, useParams } from "react-router-dom";
import { useContent } from "../context/ContentContext";
import Picture from "../components/Picture";

function ExerciseDetails() {
  const { id } = useParams();

  const { exercises } = useContent();
  const exercise = exercises.find((item) => item.id === id);

  if (!exercise) {
    return (
      <main className="min-h-screen bg-bg px-6 py-32 text-center text-fg">
        <h1 className="text-5xl font-black">Exercise Not Found</h1>

        <Link
          to="/exercises"
          className="mt-8 inline-block rounded-full bg-accent px-7 py-3 font-bold text-accent-fg"
        >
          Back to Exercises
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg px-6 py-24 text-fg">
      <div className="mx-auto max-w-7xl">

        {/* Back */}
        <Link
          to="/exercises"
          className="inline-block font-bold text-muted transition hover:text-accent-text"
        >
          ← Back to Exercises
        </Link>

        {/* Hero */}
        <section className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-center">

          <div className="overflow-hidden rounded-3xl border border-line bg-surface">
            <Picture
              src={exercise.image}
              alt={exercise.name}
              className="h-125 w-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-fg">
                {exercise.category}
              </span>

              <span className="rounded-full bg-surface-2 px-4 py-2 text-sm font-bold text-muted">
                {exercise.level}
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-black uppercase sm:text-7xl">
              {exercise.name}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted">
              {exercise.description}
            </p>

            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-wider text-subtle">
                Primary Muscles
              </p>

              <p className="mt-2 text-xl font-bold text-accent-text">
                {exercise.muscle}
              </p>
            </div>

            <button className="mt-8 rounded-full bg-accent px-7 py-4 font-black uppercase tracking-wide text-accent-fg transition hover:scale-105 hover:bg-accent-hover">
              Never Give Up
            </button>
          </div>
        </section>

        {/* Training */}
        {(exercise.training?.length > 0 || exercise.workout?.length > 0) && (
        <section className="mt-24 grid gap-12 lg:grid-cols-2">

          {exercise.training?.length > 0 && (
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
              Technique
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase">
              How To Perform
            </h2>

            <div className="mt-8 space-y-4">
              {exercise.training.map((step, index) => (
                <div
                  key={`${index}-${step}`}
                  className="flex gap-5 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-black text-accent-fg">
                    {index + 1}
                  </span>

                  <p className="leading-relaxed text-muted">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          )}

          {/* Workout */}
          {exercise.workout?.length > 0 && (
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
              Training
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase">
              Recommended Workout
            </h2>

            <div className="mt-8 rounded-3xl border border-line bg-surface p-8">

              <div className="space-y-5">
                {exercise.workout.map((item, index) => (
                  <div
                    key={`${index}-${item}`}
                    className="flex items-center justify-between border-b border-line pb-5"
                  >
                    <span className="text-muted">
                      {item.split(" ")[1] || "Training"}
                    </span>

                    <span className="font-black text-accent-text">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <button className="mt-8 w-full rounded-full bg-accent py-4 font-black uppercase text-accent-fg transition hover:bg-accent-hover">
                Follow The Instructions
              </button>
            </div>
          </div>
          )}
        </section>
        )}

        {/* Progressions */}
        {exercise.progressions?.length > 0 && (
        <section className="mt-24 pb-20">

          <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
            Progression
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase sm:text-5xl">
            Master The Movement
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {exercise.progressions.map((progression, index) => (
              <div
                key={`${index}-${progression}`}
                className="rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50"
              >
                <span className="text-sm font-black text-accent-text">
                  STEP {index + 1}
                </span>

                <h3 className="mt-3 font-black">
                  {progression}
                </h3>
              </div>
            ))}
          </div>
        </section>
        )}

      </div>
    </main>
  );
}

export default ExerciseDetails;