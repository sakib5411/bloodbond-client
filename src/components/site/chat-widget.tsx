"use client";

import { useState, type FormEvent } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { apiSend } from "@/lib/api";

interface Message {
  role: "bot" | "user";
  text: string;
}

const STARTERS = ["Who can donate blood?", "How should I prepare?", "What happens after donating?"];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! I'm the BloodBond assistant. Ask me about donor eligibility, preparation, the donation process or aftercare.",
    },
  ]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setMessages((current) => [...current, { role: "user", text: question }]);
    setInput("");
    setBusy(true);
    try {
      const payload = await apiSend<{ answer: string }>("/api/chat", { message: question });
      setMessages((current) => [...current, { role: "bot", text: payload.data.answer }]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "bot",
          text: error instanceof Error ? error.message : "I could not answer just now. Please try again.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {open ? (
        <div className="flex h-[30rem] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-blood-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <div>
                <p className="text-sm font-semibold">BloodDonation Guide</p>
                <p className="text-[11px] text-blood-100">AI-powered, always learning</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-cream-50 p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-auto bg-blood-600 text-white"
                    : "bg-white text-ink-700 shadow-sm"
                }`}
              >
                {message.role === "bot" ? (
                  <span className="mb-1 flex items-center gap-1 text-[11px] font-bold text-blood-600 uppercase">
                    <Bot className="h-3 w-3" /> Assistant
                  </span>
                ) : null}
                {message.text}
              </div>
            ))}
            {busy ? <p className="text-xs text-ink-500">Thinking...</p> : null}
          </div>
          {messages.length <= 2 ? (
            <div className="flex flex-wrap gap-1.5 px-3 pt-3">
              {STARTERS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => void send(starter)}
                  className="rounded-full border border-ink-200 bg-white px-2.5 py-1 text-[11px] text-ink-600 hover:border-blood-300"
                >
                  {starter}
                </button>
              ))}
            </div>
          ) : null}
          <form onSubmit={onSubmit} className="flex items-center gap-2 p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about blood donation..."
              className="input py-2 text-xs"
            />
            <button type="submit" className="btn-primary h-9 w-9 shrink-0 p-0" disabled={busy}>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid h-13 w-13 place-items-center rounded-full bg-blood-600 p-3.5 text-white shadow-xl shadow-blood-600/30 transition hover:-translate-y-1"
        aria-label="Open donation assistant"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
