"use client";

import { useState, type FormEvent } from "react";
import { buttonClass } from "../ui/Button";

const FIELD = "mt-1.5 w-full rounded-xl border border-line bg-raised px-4 py-3 text-ink transition-colors hover:border-soft focus:border-mint focus:outline-2 focus:outline-mint";

export function ContactForm({ email, endpoint }: { email: string; endpoint: string | null }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "opened" | "failed">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!endpoint) {
      const subject = `Message from ${data.get("name")}`;
      location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(String(data.get("message")))}`;
      setState("opened");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block font-medium">
        Your name
        <input name="name" required autoComplete="name" className={FIELD} />
      </label>
      {endpoint && (
        <label className="block font-medium">
          Your email
          <input name="email" type="email" required autoComplete="email" className={FIELD} />
        </label>
      )}
      <label className="block font-medium">
        Message
        <textarea name="message" required rows={5} className={`${FIELD} resize-y`} />
      </label>
      <button type="submit" disabled={state === "sending"} className={`${buttonClass("secondary")} disabled:opacity-60`}>
        {endpoint ? (state === "sending" ? "Sending" : "Send message") : "Continue in email app"}
      </button>
      <p role="status" className="min-h-6 text-soft">
        {state === "sent" && "Message sent. I'll reply by email."}
        {state === "opened" && `Your email app should open with the message ready. If it doesn't, write to ${email}.`}
        {state === "failed" && `The message didn't send. Try again, or write to ${email}.`}
      </p>
    </form>
  );
}
