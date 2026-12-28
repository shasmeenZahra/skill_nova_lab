"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const serviceOptions = [
  "Website / Web App",
  "AI Chatbot / Automation",
  "Design (Logo / Branding / Social)",
  "Video Editing",
  "Something else",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(() => {
    const param = searchParams.get("service");
    return serviceOptions.find((opt) => param && opt.toLowerCase().includes(param.toLowerCase())) ?? serviceOptions[0];
  });
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus({ type: "error", text: data.error || "Something went wrong. Please try again." });
        return;
      }

      setStatus({ type: "success", text: "Message sent successfully. Thank you — we will get back to you soon." });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({ type: "error", text: "Could not send your message. Please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-panel border border-line rounded-[20px] p-8">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-[13px] text-muted">Name</label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="bg-panel-2 border border-line rounded-[10px] px-3.5 py-3 text-sm text-ink focus:outline-none focus:border-teal"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-[13px] text-muted">Email</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="bg-panel-2 border border-line rounded-[10px] px-3.5 py-3 text-sm text-ink focus:outline-none focus:border-teal"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="service" className="text-[13px] text-muted">What do you need?</label>
        <select
          id="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="bg-panel-2 border border-line rounded-[10px] px-3.5 py-3 text-sm text-ink focus:outline-none focus:border-teal"
        >
          {serviceOptions.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[13px] text-muted">Message</label>
        <textarea
          id="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me a bit about what you're looking for..."
          className="bg-panel-2 border border-line rounded-[10px] px-3.5 py-3 text-sm text-ink resize-none focus:outline-none focus:border-teal"
        />
      </div>
      {status && (
        <p
          className={`rounded-[10px] border px-3.5 py-3 text-[13px] leading-relaxed ${
            status.type === "success" ? "border-teal/30 bg-teal/10 text-teal" : "border-red-400/30 bg-red-400/10 text-red-400"
          }`}
          role="status"
          aria-live="polite"
        >
          {status.text}
        </p>
      )}
      <button type="submit" disabled={sending} className="mt-1.5 px-[30px] py-[14px] rounded-full text-sm font-semibold bg-gradient-to-r from-teal to-violet text-deep transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">
        {sending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
