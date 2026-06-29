import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="bg-ink min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow text-brass mb-4">404</p>
      <h1 className="font-display text-bone text-5xl mb-5">Page not found.</h1>
      <p className="text-bone/60 mb-8 max-w-md">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link
        to="/"
        className="bg-brass text-ink px-7 py-3.5 font-medium hover:bg-brass-dark transition-colors"
      >
        Back to Home
      </Link>
    </section>
  );
}
