import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../data/content";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[index];

  function go(delta) {
    setIndex((i) => (i + delta + testimonials.length) % testimonials.length);
  }

  return (
    <section className="bg-ink-soft py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow text-brass mb-8">No. 04 — Members</p>
        <blockquote
          key={index}
          className="font-display text-bone text-2xl sm:text-3xl leading-relaxed reveal"
        >
          “{current.quote}”
        </blockquote>
        <p className="text-bone/50 text-sm mt-6">
          {current.name} · {current.member}
        </p>

        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="text-bone/50 hover:text-brass transition-colors p-2"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === index ? "bg-brass" : "bg-bone/20"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="text-bone/50 hover:text-brass transition-colors p-2"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
