"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { WHATSAPP_URL } from "@/lib/i18n";
import type { DENTAL_LANDING } from "@/lib/i18n-dental";
import { fbqTrack } from "@/lib/fbq";

const inputCls =
  "w-full rounded-[11px] border border-[#D0D5DD] bg-white px-[15px] py-[13px] text-[15px] text-[#101828] focus:border-[#0E7C86] focus:outline-none focus:ring-[3px] focus:ring-[#0E7C86]/15";

export default function WaitlistForm({ t }: { t: (typeof DENTAL_LANDING)["es"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const loadedAt = useRef(0);
  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const eventId =
      typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now());
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: "dental-office",
          name: field("name"),
          email: field("email"),
          phone: field("phone"),
          company: field("company"),
          city: field("city"),
          chairs: field("chairs"),
          website: field("website"),
          elapsed_ms: loadedAt.current ? Date.now() - loadedAt.current : 99999,
          event_id: eventId,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      fbqTrack("Lead", {}, { eventID: eventId });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <p role="status" className="rounded-[14px] border border-[#A6F0C6] bg-[#E7F8F0] p-6 font-semibold text-[#05603A]">
        {t.sent}
      </p>
    );
  }

  const fields = [
    { name: "name", label: t.fName, type: "text", required: true, max: 120, auto: "name" },
    { name: "email", label: t.fEmail, type: "email", required: true, max: 160, auto: "email" },
    { name: "phone", label: t.fPhone, type: "tel", required: false, max: 30, auto: "tel" },
    { name: "company", label: t.fPractice, type: "text", required: true, max: 160, auto: "organization" },
    { name: "city", label: t.fCity, type: "text", required: true, max: 80, auto: "address-level2" },
    { name: "chairs", label: t.fChairs, type: "number", required: true, max: 3, auto: "off" },
  ];

  return (
    <form onSubmit={onSubmit} data-testid="waitlist-form">
      {/* Honeypot anti-bot, igual que en el formulario de contacto. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="website">No llenar este campo</label>
        <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="block text-[13px] font-bold text-[#344054]">
            <span className="mb-[7px] block">{f.label}</span>
            <input
              className={inputCls}
              name={f.name}
              type={f.type}
              required={f.required}
              autoComplete={f.auto}
              {...(f.type === "number" ? { min: 1, max: 999 } : { maxLength: f.max })}
            />
          </label>
        ))}
      </div>
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-[#B42318]">
          {t.error}{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline">
            WhatsApp
          </a>
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 w-full rounded-[11px] bg-[#0E7C86] px-7 py-4 text-base font-bold text-white transition-colors hover:bg-[#0A636B] disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.send}
      </button>
      <p className="mt-3 text-center text-[13px] text-[#475467]">
        {t.privacy}{" "}
        <a href="/privacidad" className="underline">
          {t.privacyLink}
        </a>
        .
      </p>
    </form>
  );
}
