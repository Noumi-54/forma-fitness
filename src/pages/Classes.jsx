import PageHeader from "../components/PageHeader";
import ClassSchedule from "../components/ClassSchedule";
import { trainers } from "../data/classes";

export default function Classes() {
  return (
    <>
      <PageHeader
        eyebrow="Classes"
        title="Signature classes, built in-house."
        description="Every format on this schedule was designed by our coaching team — not licensed from somewhere else."
        image="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop"
      />
      <ClassSchedule />

      <section className="bg-ink-soft py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-brass mb-3">Coaches</p>
          <h2 className="font-display text-bone text-3xl sm:text-4xl mb-12">
            Meet the people teaching the schedule.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((t) => (
              <div key={t.name}>
                <div className="aspect-[3/4] overflow-hidden mb-4">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display text-bone text-xl mb-1">{t.name}</h3>
                <p className="eyebrow text-brass mb-2">{t.focus}</p>
                <p className="text-bone/60 text-sm leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
