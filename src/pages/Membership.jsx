import PageHeader from "../components/PageHeader";
import MembershipCalculator from "../components/MembershipCalculator";
import FAQAccordion from "../components/FAQAccordion";

const COMPARE = [
  { feature: "Home club access", single: true, allclub: true },
  { feature: "All-club access nationwide", single: false, allclub: true },
  { feature: "Unlimited group classes", single: true, allclub: true },
  { feature: "Locker rooms & sauna", single: true, allclub: true },
  { feature: "Guest passes per month", single: "1", allclub: "3" },
  { feature: "FORMA+ app discount", single: "10%", allclub: "20%" },
];

export default function Membership() {
  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="One membership. Limitless potential."
        description="Unlimited classes, real coaching, and recovery — assembled the way you actually want to train."
        image="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop"
      />
      <MembershipCalculator />

      <section className="bg-bone py-20 px-6 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow text-brass mb-3">Compare plans</p>
          <h2 className="font-display text-3xl sm:text-4xl mb-10">What's included.</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-4 font-medium text-smoke">Feature</th>
                  <th className="py-4 font-display text-lg">Single Club</th>
                  <th className="py-4 font-display text-lg">All-Club Access</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.feature} className="border-b border-ink/10">
                    <td className="py-4 text-sm">{row.feature}</td>
                    <td className="py-4 text-sm">{renderCell(row.single)}</td>
                    <td className="py-4 text-sm">{renderCell(row.allclub)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FAQAccordion />
    </>
  );
}

function renderCell(value) {
  if (value === true) return <span className="text-brass-dark">Included</span>;
  if (value === false) return <span className="text-smoke/50">—</span>;
  return value;
}
