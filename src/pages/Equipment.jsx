import { useState } from "react";
import { useContent } from "../context/ContentContext";
import { safeHref } from "../lib/url";

function Equipment() {
  const { equipment, stores } = useContent();
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Essential",
    "Useful",
    "Advanced",
    "Support",
  ];

  const filteredEquipment =
    category === "All"
      ? equipment
      : equipment.filter((item) => item.category === category);

  return (
    <main className="min-h-screen bg-bg px-6 py-24 text-fg">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <section>
          <p className="font-bold uppercase tracking-[0.3em] text-accent-text">
            Training Equipment
          </p>

          <h1 className="mt-3 text-5xl font-black uppercase sm:text-7xl">
            Equipment
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            You don't need a lot of equipment to start calisthenics. However,
            the right equipment can make training more comfortable, versatile
            and effective.
          </p>
        </section>

        {/* Important Notice */}
        <section className="mt-10 rounded-3xl border border-accent/20 bg-accent/5 p-6">
          <div className="flex gap-4">
            <span className="text-2xl">💡</span>

            <div>
              <h2 className="font-black uppercase">
                Equipment Recommendations
              </h2>

              <p className="mt-2 leading-relaxed text-muted">
                This page does not sell equipment. It provides recommendations
                and information to help you decide what may be useful for your
                training. Equipment is optional — your consistency and
                technique matter more.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mt-12">
          <div className="flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-6 py-3 font-bold transition ${
                  category === item
                    ? "bg-accent text-accent-fg"
                    : "bg-surface text-muted hover:text-fg"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Equipment Grid */}
        <section className="mt-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredEquipment.map((item) => (
              <EquipmentCard
                key={item.id}
                item={item}
              />
            ))}

          </div>
        </section>

        {/* Recommended Setup */}
        <section className="mt-24">

          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
              Recommended Setup
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase sm:text-5xl">
              Start With The Essentials
            </h2>

            <p className="mt-5 max-w-2xl text-muted">
              If you're building a home calisthenics setup, you don't need
              everything on this page. Start with the equipment that gives you
              the most training possibilities.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">

            <SetupCard
              number="01"
              title="Pull Up Bar"
              text="Your main tool for pulling strength and hanging exercises."
            />

            <SetupCard
              number="02"
              title="Parallettes"
              text="Great for pushing exercises, L-sits, handstands and planche work."
            />

            <SetupCard
              number="03"
              title="Resistance Bands"
              text="Useful for assistance, mobility and progressing difficult skills."
            />

          </div>
        </section>

        {/* Stores */}
        <section className="mt-24">

          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
              Where To Find Equipment
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase sm:text-5xl">
              Recommended Stores
            </h2>

            <p className="mt-5 max-w-2xl text-muted">
              We don't sell equipment. If you want to purchase equipment,
              here are some well-known calisthenics-focused stores to explore.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {stores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
              />
            ))}

          </div>
        </section>

        {/* Final Message */}
        <section className="mt-24 rounded-3xl bg-accent px-6 py-16 text-center text-accent-fg">

          <p className="font-bold uppercase tracking-[0.25em]">
            Remember
          </p>

          <h2 className="mt-4 text-4xl font-black uppercase sm:text-6xl">
            You Are The Equipment
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg">
            Calisthenics can be trained almost anywhere. Equipment should
            support your training, not become a requirement for it.
          </p>

        </section>

      </div>
    </main>
  );
}

function EquipmentCard({ item }) {
  return (
    <article className="group rounded-3xl border border-line bg-surface p-7 transition duration-300 hover:-translate-y-2 hover:border-accent/50">

      <div className="flex items-start justify-between">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-3xl">
          {item.icon}
        </div>

        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-text">
          {item.category}
        </span>

      </div>

      <h2 className="mt-7 text-2xl font-black uppercase">
        {item.name}
      </h2>

      <p className="mt-4 leading-relaxed text-subtle">
        {item.description}
      </p>

      <div className="mt-6">

        <p className="text-xs font-bold uppercase tracking-wider text-subtle">
          Useful For
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {item.exercises.map((exercise) => (
            <span
              key={exercise}
              className="rounded-lg bg-surface-2 px-3 py-2 text-xs text-muted"
            >
              {exercise}
            </span>
          ))}
        </div>

      </div>

    </article>
  );
}

function SetupCard({ number, title, text }) {
  return (
    <div className="rounded-3xl border border-line bg-surface p-7">

      <span className="font-black text-accent-text">
        {number}
      </span>

      <h3 className="mt-5 text-2xl font-black uppercase">
        {title}
      </h3>

      <p className="mt-3 leading-relaxed text-subtle">
        {text}
      </p>

    </div>
  );
}

function StoreCard({ store }) {
  return (
    <article className="flex flex-col rounded-3xl border border-line bg-surface p-7 transition duration-300 hover:-translate-y-2 hover:border-accent/50">

      <h2 className="text-2xl font-black uppercase">
        {store.name}
      </h2>

      <p className="mt-4 flex-1 leading-relaxed text-subtle">
        {store.description}
      </p>

      <a
        href={safeHref(store.url)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 rounded-full bg-accent px-6 py-3 text-center font-black uppercase text-accent-fg transition hover:bg-accent-hover"
      >
        Visit Store →
      </a>

    </article>
  );
}

export default Equipment;