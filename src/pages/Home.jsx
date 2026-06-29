import Hero from "../components/Hero";
import OfferingsGrid from "../components/OfferingsGrid";
import Marquee from "../components/Marquee";
import MembershipCalculator from "../components/MembershipCalculator";
import Testimonials from "../components/Testimonials";
import FAQAccordion from "../components/FAQAccordion";

export default function Home() {
  return (
    <>
      <Hero />
      <OfferingsGrid />
      <Marquee />
      <MembershipCalculator />
      <Testimonials />
      <FAQAccordion />
    </>
  );
}
