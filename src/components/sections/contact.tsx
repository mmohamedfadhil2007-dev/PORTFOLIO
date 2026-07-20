"use client";

import { Check, Copy, GitFork, Mail, Network, Phone } from "lucide-react";
import { useState } from "react";
import { person } from "@/data/portfolio";
import { ContactForm } from "@/components/ui/contact-form";

export function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  return (
    <section className="contact section-dark" id="contact">
      <div className="section-shell">
        <div className="contact-heading" data-reveal>
          <p className="eyebrow light">09 / Contact</p>
          <h2>Let’s build something<br/><em>worth using.</em></h2>
          <p>I’m currently open to internships, thoughtful collaborations, and conversations about software.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-direct" data-reveal>
            <a className="email-display" href={`mailto:${person.email}`}><Mail /> <span>{person.email}</span></a>
            <button className="copy-button" type="button" onClick={copyEmail}>{copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy email"}</button>
            <div className="contact-links">
              <a href={`tel:${person.phoneHref}`}><Phone />{person.phone}</a>
              <a href={person.linkedin} target="_blank" rel="noreferrer"><Network />LinkedIn</a>
              <a href={person.github} target="_blank" rel="noreferrer"><GitFork />GitHub</a>
            </div>
          </div>
          <div data-reveal><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
