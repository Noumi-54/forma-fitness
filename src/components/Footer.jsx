import { Link } from "react-router-dom";
import NewsletterSignup from "./NewsletterSignup";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <div className="font-display text-3xl mb-4">FORMA</div>
            <p className="text-bone/60 text-sm leading-relaxed max-w-xs mb-6">
              A members' athletic club built around coaching, recovery, and
              spaces designed to be lived in, not just trained in.
            </p>
            <NewsletterSignup />
          </div>

          <FooterColumn
            title="Club"
            links={[
              { to: "/clubs", label: "Find a Club" },
              { to: "/membership", label: "Membership" },
              { to: "/classes", label: "Class Schedule" },
              { to: "/personal-training", label: "Personal Training" },
            ]}
          />

          <FooterColumn
            title="Company"
            links={[
              { to: "/pilates-spa", label: "Pilates & Spa" },
              { to: "/contact", label: "Contact Us" },
              { to: "/faq", label: "FAQs" },
              { to: "/contact", label: "Careers" },
            ]}
          />

          <FooterColumn
            title="Legal"
            links={[
              { to: "/privacy", label: "Privacy Policy" },
              { to: "/terms", label: "Terms & Conditions" },
              { to: "/contact", label: "Member Policies" },
            ]}
          />
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-bone/40 text-xs">
            © {new Date().getFullYear()} FORMA Athletic Club. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-sm">
            <a href="#" className="text-bone/60 hover:text-brass transition-colors">Instagram</a>
            <a href="#" className="text-bone/60 hover:text-brass transition-colors">YouTube</a>
            <a href="#" className="text-bone/60 hover:text-brass transition-colors">X</a>
            <a href="#" className="text-bone/60 hover:text-brass transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <div className="eyebrow text-brass mb-4">{title}</div>
      <ul className="flex flex-col gap-3">
        {links.map((l, i) => (
          <li key={i}>
            <Link to={l.to} className="text-sm text-bone/70 hover:text-bone transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
