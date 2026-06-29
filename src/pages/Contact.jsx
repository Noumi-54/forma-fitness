import PageHeader from "../components/PageHeader";
import ContactForm from "../components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Talk to a real person." />

      <section className="bg-bone py-20 px-6 lg:px-10">
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16">
          <div>
            <h2 className="font-display text-3xl mb-6">Get in touch.</h2>
            <p className="text-smoke leading-relaxed mb-8">
              Whether you're choosing a membership, planning a corporate
              account, or have a press inquiry — send a message and the right
              team will follow up within one business day.
            </p>
            <ul className="space-y-5 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brass" /> hello@formaclub.example
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brass" /> (212) 555-0148
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-brass" /> Clubs in New York, Los Angeles, Chicago, Miami & San Francisco
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
