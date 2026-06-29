import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | error | success

  function handleSubmit(e) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xs">
      <label htmlFor="newsletter-email" className="eyebrow text-bone/60 block mb-2">
        Get club news & offers
      </label>
      <div className="flex border-b border-bone/30 focus-within:border-brass transition-colors">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="you@email.com"
          className="bg-transparent flex-1 py-2 text-sm text-bone placeholder:text-bone/30 outline-none"
        />
        <button
          type="submit"
          className="text-bone/60 hover:text-brass text-sm py-2 transition-colors"
        >
          Submit
        </button>
      </div>
      <p className="text-xs mt-2 min-h-[1rem]" role="status">
        {status === "error" && (
          <span className="text-brass">Enter a valid email to subscribe.</span>
        )}
        {status === "success" && (
          <span className="text-bone/50">You're subscribed.</span>
        )}
      </p>
    </form>
  );
}
