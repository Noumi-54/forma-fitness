import { useMemo, useState } from "react";
import { Clock, User, X } from "lucide-react";
import { days, categories, classes } from "../data/classes";

export default function ClassSchedule() {
  const today = days[(new Date().getDay() + 6) % 7]; // Mon-first index
  const [day, setDay] = useState(today);
  const [category, setCategory] = useState("All");
  const [selectedClass, setSelectedClass] = useState(null);

  const filtered = useMemo(() => {
    return classes
      .filter((c) => c.day === day)
      .filter((c) => category === "All" || c.category === category)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [day, category]);

  return (
    <section className="bg-bone py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-brass mb-3">No. 05 — This week</p>
        <h2 className="font-display text-4xl sm:text-5xl mb-10">Class schedule.</h2>

        <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={`eyebrow px-5 py-3 shrink-0 border-b-2 transition-colors ${
                day === d ? "border-brass text-ink" : "border-transparent text-smoke hover:text-ink"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                category === c
                  ? "bg-ink text-bone border-ink"
                  : "border-ink/20 text-smoke hover:border-ink/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-smoke py-10">No classes match this filter on {day}.</p>
        ) : (
          <div className="flex flex-col divide-y divide-ink/10">
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedClass(c)}
                className="grid grid-cols-[80px_1fr_auto] sm:grid-cols-[100px_1fr_140px_auto] items-center gap-4 py-5 text-left hover:bg-ink/[0.03] transition-colors px-2"
              >
                <span className="text-sm text-smoke flex items-center gap-1.5">
                  <Clock size={13} /> {c.time}
                </span>
                <span>
                  <span className="font-display text-xl block">{c.name}</span>
                  <span className="text-xs text-smoke">{c.category} · {c.duration} min</span>
                </span>
                <span className="hidden sm:flex items-center gap-1.5 text-sm text-smoke">
                  <User size={13} /> {c.instructor}
                </span>
                <span className="eyebrow text-brass justify-self-end">Book →</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedClass && (
        <div
          className="fixed inset-0 bg-ink/70 z-[60] flex items-center justify-center px-6"
          onClick={() => setSelectedClass(null)}
        >
          <div
            className="bg-bone max-w-md w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close"
              onClick={() => setSelectedClass(null)}
              className="absolute top-4 right-4 text-smoke hover:text-ink"
            >
              <X size={20} />
            </button>
            <p className="eyebrow text-brass mb-3">{selectedClass.category}</p>
            <h3 className="font-display text-3xl mb-3">{selectedClass.name}</h3>
            <p className="text-smoke mb-1">
              {selectedClass.day} · {selectedClass.time} · {selectedClass.duration} minutes
            </p>
            <p className="text-smoke mb-6">Coached by {selectedClass.instructor}</p>
            <div className="flex gap-1 mb-6" aria-label={`Intensity ${selectedClass.intensity} of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 ${
                    i < selectedClass.intensity ? "bg-brass" : "bg-ink/10"
                  }`}
                />
              ))}
            </div>
            <button className="bg-ink text-bone w-full py-3.5 font-medium hover:bg-ink/85 transition-colors">
              Reserve Your Spot
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
