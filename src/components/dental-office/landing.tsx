"use client";

import Image from "next/image";
import {
  Activity,
  BarChart3,
  CalendarDays,
  FileSignature,
  FileText,
  FolderOpen,
  Globe,
  Package,
  Wallet,
} from "lucide-react";
import { LanguageProvider, useLanguage } from "@/lib/language-context";
import { DENTAL_LANDING } from "@/lib/i18n-dental";
import { DENTAL_LOGO_DARK_SRC, DENTAL_LOGO_SRC } from "@/lib/dental-office";
import WaitlistForm from "./waitlist-form";

const ICONS = [CalendarDays, FolderOpen, Activity, Wallet, FileSignature, Globe, Package, BarChart3];
const WRAP = "mx-auto max-w-[1160px] px-5 md:px-10";

function Shot({ src, alt, w, h, priority }: { src: string; alt: string; w: number; h: number; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#D5E3E8] bg-white shadow-[0_24px_60px_rgba(11,42,74,.12)]">
      <Image src={src} alt={alt} width={w} height={h} priority={priority} className="h-auto w-full" />
    </div>
  );
}

function Content() {
  const { lang, setLang } = useLanguage();
  const t = DENTAL_LANDING[lang];

  return (
    <div className="bg-white text-[#0B2A4A]">
      <header className="sticky top-0 z-50 border-b border-[#E3EDF0] bg-white/95 backdrop-blur">
        <div className={`${WRAP} flex h-[68px] items-center justify-between gap-3`}>
          <Image
            src={DENTAL_LOGO_SRC}
            alt="Dental Office"
            width={308}
            height={64}
            priority
            data-testid="dental-logo"
            className="h-8 w-auto sm:h-9"
          />
          <div className="flex items-center gap-3">
            <div className="flex overflow-hidden rounded-[9px] border border-[#CBD8DE]">
              {(["es", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-[11px] py-1.5 text-[12.5px] font-bold uppercase ${
                    lang === l ? "bg-[#0B2A4A] text-white" : "text-[#0B2A4A]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href="#acceso"
              className="hidden rounded-[10px] bg-[#0E7C86] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0A636B] sm:inline-flex"
            >
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-[#F1F8F9] pt-14 pb-16 md:pt-20 md:pb-24">
          <div className={WRAP}>
            <div className="mx-auto max-w-[760px] text-center">
              <span className="inline-flex rounded-full bg-[#D7EFF0] px-4 py-1.5 text-[13px] font-extrabold text-[#0A5C64]">
                {t.badge}
              </span>
              <h1 className="mt-5 text-[34px] font-black leading-[1.1] tracking-[-0.02em] md:text-[50px]">{t.title}</h1>
              <p className="mt-5 text-[17px] leading-relaxed text-[#475467]">{t.sub}</p>
              <a
                href="#acceso"
                className="mt-8 inline-flex rounded-[11px] bg-[#0E7C86] px-7 py-4 font-bold text-white hover:bg-[#0A636B]"
              >
                {t.cta}
              </a>
            </div>
            <div className="mx-auto mt-12 max-w-[980px]">
              <Shot src="/images/dental-office/agenda.webp" alt={t.altAgenda} w={1104} h={560} priority />
              <p className="mt-3 text-center text-[13px] text-[#475467]">{t.demoNote}</p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={WRAP}>
            <h2 className="text-center text-[28px] font-black tracking-[-0.01em] md:text-[36px]">{t.featTitle}</h2>
            <p className="mt-3 text-center text-[#475467]">{t.featSub}</p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.map((f, i) => {
                const Icon = ICONS[i];
                return (
                  <li key={f.title} data-testid="dental-feature" className="rounded-2xl border border-[#E3EDF0] p-6">
                    <Icon size={26} strokeWidth={1.8} className="text-[#0E7C86]" />
                    <h3 className="mt-4 text-[17px] font-extrabold">{f.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{f.text}</p>
                  </li>
                );
              })}
              <li data-testid="dental-cfdi" className="rounded-2xl border border-dashed border-[#B9CDD4] p-6">
                <div className="flex items-center justify-between">
                  <FileText size={26} strokeWidth={1.8} className="text-[#667085]" />
                  <span className="rounded-full bg-[#FEF0C7] px-3 py-1 text-xs font-extrabold text-[#93370D]">{t.soon}</span>
                </div>
                <h3 className="mt-4 text-[17px] font-extrabold">{t.cfdi.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{t.cfdi.text}</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-[#F7FAFB] py-16 md:py-24">
          <div className={`${WRAP} space-y-16`}>
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <h2 className="text-[26px] font-black">{t.odontoTitle}</h2>
                <p className="mt-3 leading-relaxed text-[#475467]">{t.odontoText}</p>
              </div>
              <Shot src="/images/dental-office/odontograma.webp" alt={t.altOdonto} w={1144} h={680} />
            </div>
            <div className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]">
              <div className="order-2 lg:order-1">
                <Shot src="/images/dental-office/presupuesto.webp" alt={t.altQuote} w={1144} h={270} />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-[26px] font-black">{t.quoteTitle}</h2>
                <p className="mt-3 leading-relaxed text-[#475467]">{t.quoteText}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="acceso" className="scroll-mt-20 bg-[#0B2A4A] py-16 md:py-24">
          <div className="mx-auto max-w-[680px] px-5">
            <h2 className="text-center text-[28px] font-black text-white md:text-[36px]">{t.formTitle}</h2>
            <p className="mt-3 text-center text-[#C9DCE4]">{t.formSub}</p>
            <div className="mt-8 rounded-[20px] bg-white p-6 md:p-9">
              <WaitlistForm t={t} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#071A2E] py-8 text-[#C9DCE4]">
        <div className={`${WRAP} flex flex-col items-center gap-4 text-sm sm:flex-row sm:justify-between`}>
          <Image src={DENTAL_LOGO_DARK_SRC} alt="Dental Office" width={308} height={64} className="h-8 w-auto" />
          <p>
            {t.footer}{" "}
            <a href="https://jeshuasoftware.com" className="font-bold text-white underline">
              Jeshua Software
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function DentalLanding() {
  return (
    <LanguageProvider>
      <Content />
    </LanguageProvider>
  );
}
