"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, Send, Phone, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SUGGESTED = [
  "How long do I have to file a claim?",
  "How much is my case worth?",
  "What if I was partially at fault?",
  "How does the no-fee guarantee work?",
  "How long does a case take?",
  "Do I need a lawyer?",
];

function renderMarkdown(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/\n- /g, "<br/>• ")
    .replace(/\n/g, "<br/>");
}

export default function ConsultationChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello — I'm the Hargrove & Associates AI assistant. I can answer general questions about personal injury law in Illinois, help you understand your rights, and explain how the legal process works. What can I help you with today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, timestamp: new Date() },
      ]);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Disclaimer */}
      <div className="flex items-center gap-2 bg-[rgba(27,79,216,0.06)] border border-[#1B4FD8]/20 rounded-lg px-4 py-2.5 mb-4 text-xs text-[#374151]">
        <AlertCircle className="w-3.5 h-3.5 text-[#1B4FD8] shrink-0" />
        General legal information only — not legal advice. For advice specific to your case, speak with one of our attorneys.
      </div>

      <div className="bg-white border border-[#E2E6F0] rounded-2xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="bg-[#F8F9FC] border-b border-[#E2E6F0] px-5 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1B4FD8] flex items-center justify-center">
            <Scale className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1A1E2E]">Hargrove AI Assistant</p>
            <p className="text-xs text-[#6B7280]">Illinois Personal Injury Law · Available 24/7</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#0A7C4E]" />
            <span className="text-xs text-[#6B7280]">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div ref={messagesContainerRef} className="h-80 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {msg.role === "assistant" && (
                <div className="w-7 h-7 rounded-full bg-[#1B4FD8] flex items-center justify-center shrink-0 mt-0.5">
                  <Scale className="w-3.5 h-3.5 text-white" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#1B4FD8] text-white rounded-tr-sm"
                    : "bg-[#F8F9FC] text-[#374151] rounded-tl-sm border border-[#E2E6F0]"
                }`}
                dangerouslySetInnerHTML={
                  msg.role === "assistant"
                    ? { __html: renderMarkdown(msg.content) }
                    : undefined
                }
              >
                {msg.role === "user" ? msg.content : null}
              </div>
            </motion.div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-[#1B4FD8] flex items-center justify-center shrink-0">
                <Scale className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="bg-[#F8F9FC] border border-[#E2E6F0] rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6B7280] animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              We&apos;re experiencing a technical issue. Please call us at (312) 555-0847.
            </div>
          )}
        </div>

        {/* Suggested questions */}
        {messages.length === 1 && (
          <div className="px-5 pb-3">
            <p className="text-xs text-[#6B7280] mb-2">Common questions:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs border border-[#1B4FD8]/30 text-[#1B4FD8] px-3 py-1.5 rounded-full hover:bg-[rgba(27,79,216,0.06)] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-[#E2E6F0] px-4 py-3 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send(input)}
            placeholder="Ask a question about your injury or legal rights..."
            className="flex-1 text-sm border border-[#E2E6F0] rounded-lg px-3 py-2 focus:outline-none focus:border-[#1B4FD8] focus:ring-2 focus:ring-[#1B4FD8]/10 transition-colors text-[#374151] placeholder:text-[#6B7280]/60"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="w-9 h-9 bg-[#1B4FD8] hover:bg-[#0F2FA8] disabled:opacity-40 text-white rounded-lg flex items-center justify-center transition-colors shrink-0"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mt-4">
        <Link
          href="/contact"
          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center bg-[#1B4FD8] hover:bg-[#0F2FA8] text-white font-bold text-sm px-6 py-3 rounded transition-colors"
        >
          Speak With a Real Attorney
        </Link>
        <a
          href="tel:3125550847"
          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 border border-[#1B4FD8] text-[#1B4FD8] hover:bg-[rgba(27,79,216,0.05)] font-semibold text-sm px-6 py-3 rounded transition-colors"
        >
          <Phone className="w-4 h-4" />
          (312) 555-0847
        </a>
      </div>
    </div>
  );
}
