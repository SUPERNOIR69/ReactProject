import { useState } from "react";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    const heightInMeters = Number(height) / 100;
    const weightInKg = Number(weight);

    if (!heightInMeters || !weightInKg || heightInMeters <= 0 || weightInKg <= 0) {
      return;
    }

    const result = weightInKg / (heightInMeters * heightInMeters);

    setBmi(Number(result.toFixed(1)));
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
  };

  const getCategory = () => {
    if (bmi < 18.5) {
      return {
        name: "Underweight",
        text: "Your BMI is below the standard healthy range.",
      };
    }

    if (bmi < 25) {
      return {
        name: "Healthy Weight",
        text: "Your BMI is within the standard healthy range.",
      };
    }

    if (bmi < 30) {
      return {
        name: "Overweight",
        text: "Your BMI is above the standard healthy range.",
      };
    }

    return {
      name: "Obesity",
      text: "Your BMI is in the obesity range.",
    };
  };

  return (
    <main className="min-h-screen bg-bg px-6 py-24 text-fg">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <section className="text-center">
          <p className="font-bold uppercase tracking-[0.3em] text-accent-text">
            Body Analysis
          </p>

          <h1 className="mt-3 text-5xl font-black uppercase sm:text-7xl">
            BMI Calculator
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Calculate your Body Mass Index and get a general indication of
            where your weight falls relative to your height.
          </p>
        </section>

        {/* Calculator */}
        <section className="mx-auto mt-16 max-w-4xl rounded-3xl border border-line bg-surface p-6 sm:p-10">

          <div className="grid gap-8 md:grid-cols-2">

            {/* Inputs */}
            <div>
              <h2 className="text-2xl font-black uppercase">
                Enter Your Details
              </h2>

              <p className="mt-2 text-sm text-subtle">
                Use centimeters and kilograms.
              </p>

              {/* Height */}
              <div className="mt-8">
                <label className="mb-3 block text-sm font-bold uppercase tracking-wider text-muted">
                  Height
                </label>

                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 175"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full rounded-2xl border border-line bg-surface-2 px-5 py-4 pr-16 text-lg outline-none transition focus:border-accent"
                  />

                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-subtle">
                    cm
                  </span>
                </div>
              </div>

              {/* Weight */}
              <div className="mt-6">
                <label className="mb-3 block text-sm font-bold uppercase tracking-wider text-muted">
                  Weight
                </label>

                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 70"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full rounded-2xl border border-line bg-surface-2 px-5 py-4 pr-16 text-lg outline-none transition focus:border-accent"
                  />

                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-subtle">
                    kg
                  </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex gap-3">
                <button
                  onClick={calculateBMI}
                  className="flex-1 rounded-full bg-accent px-6 py-4 font-black uppercase text-accent-fg transition hover:scale-[1.02] hover:bg-accent-hover"
                >
                  Calculate BMI
                </button>

                <button
                  onClick={reset}
                  className="rounded-full border border-line px-6 py-4 font-bold text-muted transition hover:border-fg/30 hover:text-fg"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Result */}
            <div className="flex min-h-80 items-center justify-center rounded-3xl bg-bg p-8">

              {!bmi ? (
                <div className="text-center">
                  <p className="text-7xl font-black text-fg/10">
                    BMI
                  </p>

                  <p className="mt-4 text-subtle">
                    Enter your information to calculate your BMI.
                  </p>
                </div>
              ) : (
                <div className="text-center">

                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-subtle">
                    Your BMI
                  </p>

                  <p className="mt-3 text-7xl font-black text-accent-text">
                    {bmi}
                  </p>

                  <h3 className="mt-4 text-2xl font-black uppercase">
                    {getCategory().name}
                  </h3>

                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-subtle">
                    {getCategory().text}
                  </p>

                </div>
              )}

            </div>

          </div>
        </section>

        {/* BMI Chart */}
        <section className="mt-16">

          <div className="text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
              BMI Categories
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase">
              Understanding Your Result
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-line bg-surface">

            <div className="grid grid-cols-2 border-b border-line px-6 py-5 text-sm font-bold uppercase tracking-wider text-subtle">
              <span>BMI</span>
              <span>Category</span>
            </div>

            <div className="grid grid-cols-2 border-b border-line px-6 py-5">
              <span className="font-bold text-muted">
                Below 18.5
              </span>
              <span className="text-muted">
                Underweight
              </span>
            </div>

            <div className="grid grid-cols-2 border-b border-line px-6 py-5">
              <span className="font-bold text-accent-text">
                18.5 – 24.9
              </span>
              <span className="text-muted">
                Healthy Weight
              </span>
            </div>

            <div className="grid grid-cols-2 border-b border-line px-6 py-5">
              <span className="font-bold text-muted">
                25.0 – 29.9
              </span>
              <span className="text-muted">
                Overweight
              </span>
            </div>

            <div className="grid grid-cols-2 px-6 py-5">
              <span className="font-bold text-muted">
                30.0+
              </span>
              <span className="text-muted">
                Obesity
              </span>
            </div>

          </div>
        </section>

        {/* Important Note */}
        <section className="mx-auto mt-16 max-w-4xl rounded-3xl border border-line bg-surface p-8">

          <p className="font-bold uppercase tracking-[0.25em] text-accent-text">
            Important
          </p>

          <h2 className="mt-3 text-2xl font-black uppercase">
            BMI Is Only A General Guide
          </h2>

          <p className="mt-4 leading-relaxed text-subtle">
            BMI is a simple screening measurement based only on height and
            weight. It does not directly measure body fat, muscle mass or
            overall fitness. For athletes, particularly people with significant
            muscle mass, BMI may not accurately represent body composition.
          </p>

        </section>

      </div>
    </main>
  );
}

export default BMI;