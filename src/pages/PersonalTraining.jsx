import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const STEPS = [
  {
    n: "01",
    title: "Assessment",
    desc: "A movement and goals assessment with a coach to understand where you're starting from.",
  },
  {
    n: "02",
    title: "Program Design",
    desc: "Your coach builds a multi-week program around your goals, schedule, and any history or limitations.",
  },
  {
    n: "03",
    title: "Coached Sessions",
    desc: "One-on-one sessions where your coach adjusts load, form, and pacing in real time.",
  },
  {
    n: "04",
    title: "Review & Adapt",
    desc: "Monthly check-ins to track progress and reshape the program as you get stronger.",
  },
];

export default function PersonalTraining() {
  return (
    <>
      <PageHeader
        eyebrow="Personal Training"
        title="Coaching that adapts to you."
        description="Not a templated plan — a program shaped by a coach who actually knows your training history."
        image="https://images.unsplash.com/photo-1581009137042-c349d8c87e2c?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="bg-bone py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-brass mb-3">How it works</p>
          <h2 className="font-display text-4xl sm:text-5xl mb-14 max-w-xl">
            Four steps to a program built around you.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {STEPS.map((s) => (
              <div key={s.n}>
                <p className="font-display text-brass text-3xl mb-4">{s.n}</p>
                <h3 className="font-display text-xl mb-2">{s.title}</h3>
                <p className="text-smoke text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-bone text-3xl sm:text-4xl mb-6">
            Start with a complimentary assessment.
          </h2>
          <p className="text-bone/60 mb-8 max-w-xl mx-auto">
            Book a session with a coach at any FORMA club and leave with a clear
            sense of where to start.
          </p>
          <Link
            to="/contact"
            className="bg-brass text-ink px-8 py-3.5 font-medium inline-block hover:bg-brass-dark transition-colors"
          >
            Book an Assessment
          </Link>
        </div>
      </section>
    </>
  );
}
