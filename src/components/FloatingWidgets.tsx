"use client";

import { useState } from "react";
import { FaRobot, FaWhatsapp } from "react-icons/fa";

type Message = { text: string; who: "bot" | "user" };

const quickReplies = [
  "What services do you offer?",
  "How much does it cost?",
  "Can I see some past work?",
  "How do I get started?",
];

export default function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      who: "bot",
      text: "Hi! I can answer quick questions about services, pricing, or how to get started. What would you like to know?",
    },
  ]);

  async function handleQuery(text: string) {
    if (!text.trim()) return;
    const nextMessages = [...messages, { text: text.trim(), who: "user" as const }];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((message) => ({
            role: message.who === "bot" ? "assistant" : "user",
            content: message.text,
          })),
        }),
      });
      const data = (await response.json()) as { answer?: string; error?: string };
      setMessages((prev) => [...prev, { text: data.answer || data.error || "Please try again.", who: "bot" }]);
    } catch {
      setMessages((prev) => [...prev, { text: "The assistant is temporarily unavailable. Please try again.", who: "bot" }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <a
        href="https://wa.me/923213188400"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with Skillnova on WhatsApp"
        className="fixed z-200 bottom-[26px] right-[98px] max-[520px]:right-[26px] max-[520px]:bottom-[96px] w-[60px] h-[60px] rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-transform hover:scale-[1.06]"
      >
        <FaWhatsapp className="h-6 w-6" />
      </a>

      <button
        onClick={() => setChatOpen((v) => !v)}
        aria-label="Open chat assistant"
        className="fixed z-200 bottom-[26px] right-[26px] w-[60px] h-[60px] rounded-full bg-gradient-to-br from-teal to-violet flex items-center justify-center text-deep shadow-[0_8px_24px_rgba(76,224,210,0.35)] transition-transform hover:scale-[1.06]"
      >
        <FaRobot className="h-6 w-6" />
      </button>

      {chatOpen && (
        <div className="fixed z-200 bottom-[98px] right-[26px] w-[340px] max-w-[88vw] h-[440px] bg-panel border border-line rounded-[18px] flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="px-[18px] py-4 border-b border-line flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-teal shadow-[0_0_8px_var(--color-teal)]" />
            <div>
              <b className="text-sm block">Skillnova Assistant</b>
              <span className="text-[11.5px] text-muted">Ask anything · Call: <a href="tel:03213188400" className="hover:text-teal">03213188400</a></span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3.5 py-2.5 rounded-[14px] text-[13.5px] leading-relaxed ${
                  m.who === "bot"
                    ? "bg-panel-2 self-start rounded-bl-[4px]"
                    : "bg-gradient-to-r from-teal to-violet text-deep self-end rounded-br-[4px]"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 px-4 pb-3">
            {quickReplies.map((question) => (
              <button
                key={question}
                onClick={() => handleQuery(question)}
                disabled={loading}
                className="text-[12px] px-3 py-1.5 rounded-full border border-line text-muted transition-colors hover:border-teal hover:text-teal"
              >
                {question}
              </button>
            ))}
          </div>

          <form
            className="flex border-t border-line p-2.5 gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              handleQuery(input);
              setInput("");
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={loading ? "Assistant is thinking..." : "Ask anything..."}
              disabled={loading}
              className="flex-1 bg-panel-2 border border-line rounded-[10px] px-3 py-2.5 text-[13.5px] text-ink focus:outline-none focus:border-teal"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-teal to-violet rounded-[10px] px-4 font-semibold text-deep text-[13px] disabled:cursor-wait disabled:opacity-60"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
