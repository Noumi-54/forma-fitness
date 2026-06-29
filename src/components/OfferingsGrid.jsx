import { Link } from "react-router-dom";
import { useReveal } from "../lib/useReveal";

const OFFERINGS = [
  {
    title: "Signature Classes",
    desc: "Strength, cycle, and conditioning formats you won't find outside FORMA, capped at small sizes.",
    to: "/classes",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Personal Training",
    desc: "One-on-one coaching built around your schedule, your history, and a program that actually adapts.",
    to: "/personal-training",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Studio Pilates",
    desc: "Private Reformer sessions for core control, posture, and the kind of mobility that carries into everything else.",
    to: "/pilates-spa",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Recovery & Spa",
    desc: "Sauna, cold plunge, and treatment rooms designed for the day after a hard session, not just the session itself.",
    to: "/pilates-spa",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Club Amenities",
    desc: "Locker rooms, steam rooms, and lounges built to a standard you'd actually want to spend time in.",
    to: "/clubs",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Iconic Spaces",
    desc: "Every club is designed around its neighborhood, not a franchise template — no two FORMA clubs look alike.",
    to: "/clubs",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=900&auto=format&fit=crop",
  },
];

export default function OfferingsGrid() {
  const [ref, visible] = useReveal();

  return (
    <section ref={ref} className="bg-bone py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="eyebrow text-brass mb-3">No. 02 — Disciplines</p>
            <h2 className="font-display text-4xl sm:text-5xl max-w-xl">
              Where luxury and training meet.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10">
          {OFFERINGS.map((o, i) => (
            <Link
              to={o.to}
              key={o.title}
              className={`group relative bg-bone aspect-[4/5] overflow-hidden block ${
                visible ? "reveal" : "opacity-0"
              }`}
              style={{ animationDelay: visible ? `${i * 80}ms` : undefined }}
            >
              <img
                src={o.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-6">
                <h3 className="font-display text-bone text-2xl mb-2">{o.title}</h3>
                <p className="text-bone/70 text-sm leading-relaxed max-w-[90%]">
                  {o.desc}
                </p>
                <span className="eyebrow text-brass mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Discover More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
