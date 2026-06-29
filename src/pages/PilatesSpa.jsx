import PageHeader from "../components/PageHeader";

const SPA_SERVICES = [
  { name: "Deep Tissue Massage", duration: "50 min", price: 165 },
  { name: "Infrared Sauna Session", duration: "30 min", price: 45 },
  { name: "Cold Plunge + Contrast Therapy", duration: "20 min", price: 35 },
  { name: "Cupping Therapy", duration: "40 min", price: 130 },
  { name: "Facial Recovery Treatment", duration: "45 min", price: 145 },
];

export default function PilatesSpa() {
  return (
    <>
      <PageHeader
        eyebrow="Pilates & Spa"
        title="Recover with the same intention you train."
        description="Private Reformer Pilates and a full recovery menu, built into your membership."
        image="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="bg-bone py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="eyebrow text-brass mb-3">Pilates</p>
            <h2 className="font-display text-3xl sm:text-4xl mb-6">Authentic, private Reformer work.</h2>
            <p className="text-smoke leading-relaxed mb-6">
              Each session is one-on-one with a classically trained instructor, focused
              on core control, alignment, and the kind of mobility that carries into
              every other part of your training.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-ink/10 pb-3">
                <span>Private Reformer Session</span><span>50 min · $145</span>
              </li>
              <li className="flex justify-between border-b border-ink/10 pb-3">
                <span>Duet Reformer Session</span><span>50 min · $95 / person</span>
              </li>
              <li className="flex justify-between border-b border-ink/10 pb-3">
                <span>Mat Pilates (Group)</span><span>45 min · Included in membership</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-brass mb-3">Spa & Recovery</p>
            <h2 className="font-display text-3xl sm:text-4xl mb-6">A full recovery menu.</h2>
            <p className="text-smoke leading-relaxed mb-6">
              Sauna and cold plunge are included with every membership. Treatments
              below are available à la carte or as part of the Recovery & Spa add-on.
            </p>
            <ul className="space-y-3 text-sm">
              {SPA_SERVICES.map((s) => (
                <li key={s.name} className="flex justify-between border-b border-ink/10 pb-3">
                  <span>{s.name}</span>
                  <span>{s.duration} · ${s.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
