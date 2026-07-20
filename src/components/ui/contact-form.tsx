"use client";

import { Check, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return form.reportValidity();
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!key) {
      setState("error");
      setMessage("Form setup is pending. Please use the direct email link for now.");
      return;
    }
    setState("loading");
    setMessage("");
    const data = new FormData(form);
    data.append("access_key", key);
    data.append("subject", "New portfolio message for Mohamed Fadhil M");
    data.append("from_name", "Portfolio contact form");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message ?? "Submission failed");
      form.reset();
      setState("success");
      setMessage("Message sent — thanks for reaching out.");
    } catch {
      setState("error");
      setMessage("Couldn’t send that message. Please email me directly instead.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-label="Contact form">
      <input type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" />
      <label><span>Name</span><input name="name" type="text" autoComplete="name" minLength={2} maxLength={80} placeholder="Your name" required /></label>
      <label><span>Email</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label className="full-field"><span>Message</span><textarea name="message" rows={4} minLength={10} maxLength={2000} placeholder="Tell me about the opportunity or idea…" required /></label>
      <div className="form-footer">
        <button className="button button-yellow" type="submit" disabled={state === "loading" || state === "success"}>
          {state === "loading" ? <LoaderCircle className="spin" /> : state === "success" ? <Check /> : <Send />}
          {state === "loading" ? "Sending…" : state === "success" ? "Sent" : "Send message"}
        </button>
        <p className={`form-status ${state}`} role="status" aria-live="polite">{message}</p>
      </div>
    </form>
  );
}
