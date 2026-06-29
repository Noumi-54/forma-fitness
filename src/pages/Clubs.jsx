import PageHeader from "../components/PageHeader";
import LocationsFinder from "../components/LocationsFinder";

export default function Clubs() {
  return (
    <>
      <PageHeader
        eyebrow="Clubs"
        title="Six cities. One standard."
        description="Every FORMA club is designed around its neighborhood — but the coaching, the classes, and the amenities meet the same bar everywhere."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
      />
      <LocationsFinder />
    </>
  );
}
