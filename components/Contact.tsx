"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACTS, EMAIL, INTERESTS } from "@/lib/content";
import { Frangipani } from "./Botanical";
import { ENQUIRE_EVENT } from "./EnquireLink";

const HOTEL_WHATSAPP = CONTACTS[0].whatsapp;

const field =
  "w-full rounded-none border-0 border-b border-ink/20 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-taupe focus:border-gold focus:outline-none focus:ring-0 aria-[invalid=true]:border-plum-deep";
const label = "eyebrow block";
const errorText = "mt-1 block text-sm text-plum-deep";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const MESSAGES: Record<Field, { missing: string; invalid?: string }> = {
  name: { missing: "Please tell us your name." },
  email: { missing: "Please add your email so we can reply.", invalid: "That email address doesn't look complete." },
  message: { missing: "Please add a short message — dates, guests or a question." },
};

export default function Contact() {
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | "email" | "whatsapp">(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onEnquire = (e: Event) => setInterest((e as CustomEvent<string>).detail);
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, []);

  // Inline validation in the site's own type instead of the browser's tooltips
  const validate = () => {
    const form = formRef.current!;
    const next: Errors = {};
    (Object.keys(MESSAGES) as Field[]).forEach((name) => {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      if (el.validity.valueMissing || !el.value.trim()) next[name] = MESSAGES[name].missing;
      else if (el.validity.typeMismatch) next[name] = MESSAGES[name].invalid;
    });
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    return !first;
  };

  const clearError = (name: Field) => errors[name] && setErrors((e) => ({ ...e, [name]: undefined }));

  const compose = () => {
    const data = new FormData(formRef.current!);
    const name = String(data.get("name") || "").trim();
    const subject = `Enquiry: ${interest}${name ? ` — ${name}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${data.get("email") || ""}`,
      `Phone: ${data.get("phone") || ""}`,
      `Interested in: ${interest}`,
      "",
      String(data.get("message") || ""),
    ].join("\n");
    return { subject, body };
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const { subject, body } = compose();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent("email");
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const { subject, body } = compose();
    window.open(`https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, "_blank", "noopener");
    setSent("whatsapp");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const err = (name: Field) =>
    errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${name}-error` } : { "aria-invalid": false as const };

  return (
    <section id="contact" className="section brick seam relative isolate flex-1 overflow-hidden lg:flex lg:flex-col lg:justify-center lg:py-[clamp(16px,3svh,44px)]">
      <Frangipani className="-right-6 bottom-6 hidden w-[150px] min-[1600px]:block" />
      <div className="wrap relative grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="title text-plum-deep">Plan your stay</h2>
          <span className="kicker mt-4">Enquiries &amp; bookings</span>
          <p className="mt-4 max-w-md text-ink/75 [@media(max-height:820px)]:mt-3">Call, message on WhatsApp or write to us — we usually reply within a day.</p>

          <ul className="mt-5 grid [@media(max-height:820px)]:mt-3 gap-px overflow-hidden rounded-[14px] border border-gold/30 bg-gold/30 sm:grid-cols-2">
            {CONTACTS.map((c) => (
              <li key={c.phone} className="flex flex-col bg-white p-4 [@media(max-height:820px)]:py-3">
                <p className="eyebrow">{c.role}</p>
                {c.name && <p className="mt-1 text-lg text-plum-deep">{c.name}</p>}
                {/* Number and WhatsApp always on their own lines, so all four cards line up */}
                <div className="mt-auto flex flex-col items-start gap-3 pt-1">
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hit text-[15px] font-semibold text-ink hover:text-plum">
                    {c.phone}
                  </a>
                  <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hit text-sm font-semibold text-leaf hover:underline">
                    WhatsApp →
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <a href={`mailto:${EMAIL}`} className="hit mt-3 inline-block text-lg [@media(max-height:820px)]:mt-2 text-plum-deep underline decoration-gold underline-offset-4 hover:text-plum">
            {EMAIL}
          </a>
        </div>

        <form
          ref={formRef}
          onSubmit={sendEmail}
          noValidate
          className="flex flex-col rounded-[14px] border border-gold/30 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(22,21,19,.3)] sm:p-8 lg:col-span-7"
        >
          <div className="grid flex-1 gap-x-6 gap-y-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr]">
            <label className="block">
              <span className={label}>Name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" className={field} onInput={() => clearError("name")} {...err("name")} />
              {errors.name && <span id="name-error" className={errorText}>{errors.name}</span>}
            </label>
            <label className="block">
              <span className={label}>Email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} onInput={() => clearError("email")} {...err("email")} />
              {errors.email && <span id="email-error" className={errorText}>{errors.email}</span>}
            </label>
            <label className="block">
              <span className={label}>Phone <span className="text-taupe">(optional)</span></span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+62 …" className={field} />
            </label>
            <label className="block">
              <span className={label}>Interested in</span>
              <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={`${field} cursor-pointer`}>
                {INTERESTS.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col sm:col-span-2">
              <span className={label}>Message</span>
              <textarea
                name="message"
                required
                rows={3}
                placeholder="Dates, number of guests, anything we should know…"
                className={`${field} min-h-20 flex-1 resize-none`}
                onInput={() => clearError("message")}
                {...err("message")}
              />
              {errors.message && <span id="message-error" className={errorText}>{errors.message}</span>}
            </label>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-gold">Send by email</button>
            <button type="button" onClick={sendWhatsApp} className="btn btn-ghost">Send on WhatsApp</button>
          </div>
          <p className="mt-3 text-sm text-taupe" role="status" aria-live="polite">
            {sent === "email" ? (
              <>
                Your email app should now be open with the message ready to send. Nothing opened?{" "}
                <button type="button" onClick={copyEmail} className="hit font-semibold text-plum-deep underline decoration-gold underline-offset-2">
                  {copied ? "Address copied" : `Copy ${EMAIL}`}
                </button>
              </>
            ) : sent === "whatsapp" ? (
              "WhatsApp opened in a new tab with your message ready — just press send."
            ) : (
              "Opens your email or WhatsApp app with your message ready to send."
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
