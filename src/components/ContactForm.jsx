import { useState } from "react";

const TOPICS = ["Membership", "Personal Training", "Pilates & Spa", "Corporate", "Press", "Other"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Tell us a little more — at least 10 characters.";
    }
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="border border-ink/15 p-10 text-center">
        <h3 className="font-display text-2xl mb-2">Message sent.</h3>
        <p className="text-smoke">
          Thanks, {form.name.split(" ")[0]}. A member of our team will reach out within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Field label="Full name" error={errors.name}>
        <input
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className="w-full bg-transparent border-b border-ink/20 focus:border-brass outline-none py-2"
        />
      </Field>

      <Field label="Email" error={errors.email}>
        <input
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="w-full bg-transparent border-b border-ink/20 focus:border-brass outline-none py-2"
        />
      </Field>

      <Field label="What can we help with?">
        <select
          value={form.topic}
          onChange={(e) => update("topic", e.target.value)}
          className="w-full bg-transparent border-b border-ink/20 focus:border-brass outline-none py-2"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="Message" error={errors.message}>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full bg-transparent border-b border-ink/20 focus:border-brass outline-none py-2 resize-none"
        />
      </Field>

      <button
        type="submit"
        className="bg-ink text-bone py-3.5 font-medium hover:bg-ink/85 transition-colors mt-2"
      >
        Send Message
      </button>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="eyebrow text-smoke block mb-2">{label}</span>
      {children}
      {error && <span className="text-xs text-brass-dark block mt-1.5">{error}</span>}
    </label>
  );
}
