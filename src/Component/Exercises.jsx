import { useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";
import Picture from "../components/Picture";

function Exercises() {
  const { exercises } = useContent();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch = exercise.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || exercise.category === category;

    const matchesLevel =
      level === "All" || exercise.level === level;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <main className="min-h-screen bg-bg px-6 py-24 text-fg">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <section>
          <p className="font-bold uppercase tracking-[0.3em] text-accent-text">
            Training Library
          </p>

          <h1 className="mt-3 text-5xl font-black uppercase sm:text-7xl">
            Exercises
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Explore exercises and build the strength, control and skills
            required to master calisthenics.
          </p>
        </section>

        {/* Search */}
        <section className="mt-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search exercises..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-line bg-surface px-6 py-4 text-fg outline-none transition placeholder:text-subtle focus:border-accent"
            />
          </div>
        </section>

        {/* Filters */}
        <section className="mt-6 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-subtle">
              Category
            </p>

            <div className="flex flex-wrap gap-3">
              {["All", "Push", "Pull", "Skill"].map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2.5 font-bold transition ${
                    category === item
                      ? "bg-accent text-accent-fg"
                      : "bg-surface-2 text-muted hover:text-fg"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-subtle">
              Difficulty
            </p>

            <div className="flex flex-wrap gap-3">
              {["All", "Beginner", "Intermediate", "Advanced"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => setLevel(item)}
                    className={`rounded-full px-5 py-2.5 font-bold transition ${
                      level === item
                        ? "bg-accent text-accent-fg"
                        : "bg-surface-2 text-muted hover:text-fg"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="mt-12">

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase">
              {filteredExercises.length} Exercises
            </h2>

            {(search || category !== "All" || level !== "All") && (
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setLevel("All");
                }}
                className="text-sm font-bold text-accent-text hover:text-accent-text"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredExercises.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredExercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-line bg-surface px-6 py-20 text-center">
              <p className="text-5xl">🥲</p>

              <h3 className="mt-5 text-2xl font-black">
                No exercises found
              </h3>

              <p className="mt-2 text-subtle">
                Try another search or change your filters.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function ExerciseCard({ exercise }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-2 hover:border-accent/50">

      {/* Image */}
      <div className="h-60 overflow-hidden bg-surface-2">
        <Picture
          src={exercise.image}
          alt={exercise.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
            {exercise.category}
          </span>

          <span className="text-xs text-subtle">
            {exercise.level}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-black">
          {exercise.name}
        </h3>

        <p className="mt-3 min-h-12 text-sm leading-relaxed text-subtle">
          {exercise.summary}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-subtle">
            {(exercise.muscle || "").split(",")[0].trim()}
          </span>

          <Link
            to={`/exercises/${exercise.id}`}
            className="font-bold text-muted transition hover:text-accent-text"
          >
            View →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Exercises;