import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { locations, cities } from "../data/locations";

export default function LocationsFinder() {
  const [city, setCity] = useState("All Cities");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(locations[0].id);

  const filtered = useMemo(() => {
    return locations.filter((l) => {
      const matchesCity = city === "All Cities" || l.city === city;
      const matchesQuery =
        query.trim() === "" ||
        l.name.toLowerCase().includes(query.toLowerCase()) ||
        l.city.toLowerCase().includes(query.toLowerCase());
      return matchesCity && matchesQuery;
    });
  }, [city, query]);

  const active = filtered.find((l) => l.id === activeId) || filtered[0];

  return (
    <section className="bg-bone py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-brass mb-3">Find a club</p>
        <h2 className="font-display text-4xl sm:text-5xl mb-10">
          Clubs built for their neighborhood.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="flex items-center gap-3 border-b border-ink/20 focus-within:border-brass px-1 py-2 flex-1 max-w-sm">
            <Search size={16} className="text-smoke" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by club or city"
              className="bg-transparent outline-none text-sm w-full"
              aria-label="Search clubs"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {cities.map((c) => (
              <button
                key={c}
                onClick={() => setCity(c)}
                className={`eyebrow px-4 py-2 border transition-colors ${
                  city === c
                    ? "border-brass bg-brass text-ink"
                    : "border-ink/20 hover:border-ink/50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-smoke py-12">
            No clubs match that search. Try a different city or name.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10">
            <ul className="flex flex-col divide-y divide-ink/10 max-h-[520px] overflow-y-auto">
              {filtered.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => setActiveId(l.id)}
                    className={`w-full text-left py-5 px-1 transition-colors ${
                      active?.id === l.id ? "text-brass" : "hover:text-brass/80"
                    }`}
                  >
                    <p className="font-display text-xl">{l.name}</p>
                    <p className="text-sm text-smoke mt-1">{l.address}</p>
                  </button>
                </li>
              ))}
            </ul>

            {active && (
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[520px] overflow-hidden">
                <img
                  src={active.image}
                  alt={active.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-8 text-bone">
                  <div className="flex items-center gap-2 eyebrow text-brass mb-3">
                    <MapPin size={14} /> {active.city}
                  </div>
                  <h3 className="font-display text-3xl mb-2">{active.name}</h3>
                  <p className="text-bone/70 mb-1">{active.address}</p>
                  <p className="text-bone/50 text-sm mb-4">{active.hours}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {active.tags.map((t) => (
                      <span key={t} className="text-xs border border-bone/30 px-3 py-1 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="bg-brass text-ink px-6 py-3 text-sm font-medium w-fit hover:bg-brass-dark transition-colors">
                    Tour This Club
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
