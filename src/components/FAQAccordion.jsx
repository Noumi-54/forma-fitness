import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "../data/content";

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-bone py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-brass mb-3">No. 06 — Good to know</p>
        <h2 className="font-display text-4xl sm:text-5xl mb-12">
          Frequently asked questions.
        </h2>

        <div className="border-t border-ink/15">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="border-b border-ink/15">
                <button
                  className="w-full flex items-center justify-between gap-4 py-6 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                >
                  <span className="font-display text-xl sm:text-2xl">{item.q}</span>
                  <Plus
                    size={20}
                    className={`shrink-0 text-brass transition-transform duration-300 ${
                      open ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className="overflow-hidden transition-[max-height,opacity] duration-300"
                  style={{ maxHeight: open ? "240px" : "0px", opacity: open ? 1 : 0 }}
                >
                  <p className="text-smoke leading-relaxed pb-6 max-w-xl">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
