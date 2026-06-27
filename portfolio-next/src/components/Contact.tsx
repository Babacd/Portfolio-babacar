"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send, Loader2, Check, Github, Linkedin, MessageCircle } from "lucide-react";
import { profile, socials, emailjs } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: emailjs.serviceId,
          template_id: emailjs.templateId,
          user_id: emailjs.publicKey,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-line/15 bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-soft/60 focus:border-violet/60";

  const directLinks = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: MessageCircle, label: `WhatsApp · ${profile.phoneDisplay}`, href: `https://wa.me/${profile.whatsapp}` },
    { icon: Github, label: "github.com/Babacd", href: socials.github },
    { icon: Linkedin, label: "LinkedIn", href: socials.linkedin },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 — Contact"
          title={<>Travaillons ensemble</>}
          intro="Un projet, une mission ou juste envie d'échanger ? Écris-moi, je réponds vite."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          {/* form */}
          <Reveal>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Ton nom"
                  className={inputClass}
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="Ton email"
                  className={inputClass}
                />
              </div>
              <input
                required
                value={form.subject}
                onChange={set("subject")}
                placeholder="Objet"
                className={inputClass}
              />
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={set("message")}
                placeholder="Ton message…"
                className={`${inputClass} resize-none`}
              />

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-[1.01] disabled:opacity-70 sm:w-auto"
              >
                {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === "sent" && <Check className="h-4 w-4" />}
                {(status === "idle" || status === "error") && <Send className="h-4 w-4" />}
                {status === "sending"
                  ? "Envoi…"
                  : status === "sent"
                  ? "Message envoyé !"
                  : "Envoyer le message"}
              </button>

              {status === "error" && (
                <p className="text-sm text-gold">
                  L&apos;envoi a échoué. Écris-moi directement à {profile.email}.
                </p>
              )}
            </form>
          </Reveal>

          {/* direct links */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center gap-3">
              {directLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line/12 bg-surface/40 p-4 transition-all hover:-translate-y-0.5 hover:border-violet/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line/12 bg-bg transition-colors group-hover:text-violet">
                    <l.icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-medium">{l.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
