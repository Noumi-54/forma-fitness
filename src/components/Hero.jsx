import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] cut-bottom overflow-hidden bg-ink">
      <img
        src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2000&auto=format&fit=crop"
        alt="A member training inside a FORMA club"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

      <div className="relative h-full mx-auto max-w-7xl px-6 lg:px-10 flex flex-col justify-end pb-28 pt-32">
        <p className="eyebrow text-brass mb-5 reveal">No. 01 — Membership</p>
        <h1 className="font-display text-bone text-5xl sm:text-6xl lg:text-7xl leading-[1.02] max-w-3xl reveal">
          More than movement.
        </h1>
        <p className="text-bone/70 text-lg max-w-xl mt-6 reveal">
          One membership for coaching, classes, and recovery — built around
          the way you actually want to train, not a generic plan.
        </p>
        <div className="flex flex-wrap gap-4 mt-9 reveal">
          <Link
            to="/membership"
            className="bg-brass text-ink px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-brass-dark transition-colors"
          >
            Join Now
          </Link>
          <Link
            to="/clubs"
            className="border border-bone/40 text-bone px-7 py-3.5 text-sm font-medium tracking-wide hover:border-bone transition-colors"
          >
            Find a Club
          </Link>
        </div>
      </div>
    </section>
  );
}
