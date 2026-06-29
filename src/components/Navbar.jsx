import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { to: "/clubs", label: "Clubs" },
  { to: "/membership", label: "Membership" },
  { to: "/classes", label: "Classes" },
  { to: "/personal-training", label: "Personal Training" },
  { to: "/pilates-spa", label: "Pilates & Spa" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        solid ? "bg-ink/95 backdrop-blur border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        <Link
          to="/"
          className="font-display text-2xl tracking-tight text-bone"
          onClick={() => setOpen(false)}
        >
          FORMA
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `eyebrow transition-colors ${
                  isActive ? "text-brass" : "text-bone/80 hover:text-bone"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/membership"
            className="eyebrow border border-brass text-brass px-5 py-2.5 hover:bg-brass hover:text-ink transition-colors"
          >
            Join Now
          </Link>
        </div>

        <button
          className="lg:hidden text-bone p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ink border-t border-white/10 px-6 pb-8 pt-4">
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `font-display text-2xl ${isActive ? "text-brass" : "text-bone"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/membership"
              onClick={() => setOpen(false)}
              className="eyebrow border border-brass text-brass px-5 py-3 text-center mt-2"
            >
              Join Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
