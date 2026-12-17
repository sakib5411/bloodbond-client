"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    try {
      await apiSend("/api/contact", form, "POST");
      toast.success("Message sent! We'll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send message");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
      <div>
        <label className="label" htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          className="input"
          required
          minLength={2}
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder=" e.g. Rahim Ahmed"
        />
      </div>
      <div>
        <label className="label" htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          type="email"
          className="input"
          required
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label className="label" htmlFor="contact-message">How can we help?</label>
        <textarea
          id="contact-message"
          className="input min-h-32 resize-y"
          required
          minLength={10}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Tell us what you need..."
        />
      </div>
      <button type="submit" className="btn-primary w-full justify-center" disabled={sending}>
        {sending ? "Sending..." : "Send message"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
