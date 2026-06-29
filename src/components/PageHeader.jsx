export default function PageHeader({ eyebrow, title, description, image }) {
  return (
    <section className="relative bg-ink pt-36 pb-20 px-6 lg:px-10 overflow-hidden">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        </>
      )}
      <div className="relative mx-auto max-w-4xl text-center">
        {eyebrow && <p className="eyebrow text-brass mb-4">{eyebrow}</p>}
        <h1 className="font-display text-bone text-5xl sm:text-6xl leading-tight mb-5">{title}</h1>
        {description && (
          <p className="text-bone/70 text-lg max-w-2xl mx-auto">{description}</p>
        )}
      </div>
    </section>
  );
}
