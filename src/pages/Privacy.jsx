import PageHeader from "../components/PageHeader";

export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-bone py-16 px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-smoke leading-relaxed space-y-5">
          <p>
            This is placeholder legal copy for the FORMA demo project. Replace
            this page with your actual privacy policy before using this
            template for a real business.
          </p>
          <p>
            In a production site, this page would describe what member data is
            collected, how it's used, how long it's retained, and how members
            can request access to or deletion of their data.
          </p>
        </div>
      </section>
    </>
  );
}
