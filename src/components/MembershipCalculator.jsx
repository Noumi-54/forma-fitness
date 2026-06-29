import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { basePlans, addOns } from "../data/membership";

export default function MembershipCalculator() {
  const [planId, setPlanId] = useState(basePlans[0].id);
  const [selected, setSelected] = useState([]);

  const plan = basePlans.find((p) => p.id === planId);
  const total = useMemo(() => {
    const addOnTotal = addOns
      .filter((a) => selected.includes(a.id))
      .reduce((sum, a) => sum + a.price, 0);
    return plan.price + addOnTotal;
  }, [plan, selected]);

  function toggle(id) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  return (
    <section className="bg-bone-dim py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-brass mb-3">No. 03 — Build your membership</p>
        <h2 className="font-display text-4xl sm:text-5xl max-w-xl mb-12">
          One membership. Your shape.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12">
          <div>
            <div className="mb-10">
              <p className="text-sm font-medium mb-4 text-smoke">Choose your access</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {basePlans.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlanId(p.id)}
                    className={`text-left border p-5 transition-colors ${
                      planId === p.id
                        ? "border-brass bg-ink text-bone"
                        : "border-ink/15 hover:border-ink/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-lg">{p.name}</span>
                      <span className="text-sm">${p.price}/mo</span>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        planId === p.id ? "text-bone/60" : "text-smoke"
                      }`}
                    >
                      {p.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-4 text-smoke">Add to your membership</p>
              <div className="flex flex-col gap-3">
                {addOns.map((a) => {
                  const active = selected.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      onClick={() => toggle(a.id)}
                      className={`flex items-center justify-between gap-4 text-left border p-5 transition-colors ${
                        active ? "border-brass" : "border-ink/15 hover:border-ink/40"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 w-5 h-5 shrink-0 border flex items-center justify-center ${
                            active ? "bg-brass border-brass" : "border-ink/30"
                          }`}
                        >
                          {active && <Check size={13} className="text-ink" />}
                        </span>
                        <div>
                          <p className="font-medium">{a.name}</p>
                          <p className="text-sm text-smoke">{a.description}</p>
                        </div>
                      </div>
                      <span className="text-sm shrink-0">+${a.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-ink text-bone p-8 lg:p-10 flex flex-col h-fit lg:sticky lg:top-28">
            <p className="eyebrow text-bone/50 mb-6">Your monthly total</p>
            <div key={total} className="flex items-end gap-2 mb-2 reveal">
              <span className="font-display text-6xl">${total}</span>
              <span className="text-bone/50 pb-2">/month</span>
            </div>

            <svg viewBox="0 0 240 60" className="w-full h-12 my-4" key={`line-${total}`}>
              <path
                d="M0 45 L40 38 L80 40 L120 22 L160 26 L200 10 L240 14"
                fill="none"
                stroke="#a9875a"
                strokeWidth="2"
                className="price-line"
              />
            </svg>

            <ul className="text-sm text-bone/60 space-y-2 mb-8">
              <li>{plan.name} access</li>
              {selected.map((id) => (
                <li key={id}>{addOns.find((a) => a.id === id).name}</li>
              ))}
              {selected.length === 0 && <li className="text-bone/30">No add-ons selected</li>}
            </ul>

            <button className="bg-brass text-ink py-3.5 font-medium hover:bg-brass-dark transition-colors mt-auto">
              Continue to Join
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
