import PageHeader from "../components/PageHeader";

export default function Terms() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" />
      <section className="bg-bone py-16 px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-smoke leading-relaxed space-y-5">
          <p>
            This is placeholder legal copy for the FORMA demo project. Replace
            this page with real terms and conditions before using this
            template for a real business.
          </p>
          <p>
            In a production site, this page would cover membership terms,
            billing, cancellation policy, class booking rules, and liability
            waivers.
          </p>
        </div>
      </section>
    </>
  );
}
