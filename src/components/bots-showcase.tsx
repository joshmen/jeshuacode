import Image from "next/image";
import { Check } from "lucide-react";
import { SIGNUP_URL, type Dict } from "@/lib/i18n";

/**
 * Bloque destacado de los bots. `onLanding` agrega lo que solo es cierto en la portada:
 * el chat flotante (es nuestro motor) y la seccion de precios.
 */
export default function BotsShowcase({ t, onLanding = false }: { t: Dict; onLanding?: boolean }) {
  return (
    <article
      data-testid="project-card"
      data-project="bots"
      className="card-shadow overflow-hidden rounded-2xl border border-line bg-white p-6 md:p-10"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="inline-flex items-center gap-[7px] rounded-full bg-[#E7F8F0] px-[13px] py-1.5 text-[12.5px] font-extrabold text-[#067647]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            {t.proj4Badge}
          </div>
          <h3 className="mt-4 text-[28px] font-extrabold tracking-[-0.02em] text-navy md:text-[34px]">
            {t.proj4Name}
          </h3>
          <div className="mt-1 text-[15px] font-bold text-accent-ink">{t.botsTag}</div>
          <p className="mt-3 max-w-[62ch] text-base font-medium leading-relaxed text-muted">{t.proj4Desc}</p>
        </div>
        <div className="flex flex-col items-start gap-2.5 lg:items-end">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-signup"
              className="inline-flex items-center rounded-[11px] btn-primary px-7 py-[15px] text-base font-bold leading-none"
            >
              {t.botsTry} →
            </a>
            {onLanding && (
              <a
                href="#precios"
                className="inline-flex rounded-[11px] border border-line px-5 py-[15px] text-[15px] font-bold leading-none text-accent-ink hover:border-accent/50"
              >
                {t.botsPlans}
              </a>
            )}
          </div>
          <p className="max-w-[36ch] text-[13px] font-medium text-faint lg:text-right">{t.botsTrial}</p>
        </div>
      </div>

      <div className="mt-8 grid items-center justify-items-center gap-6 rounded-2xl bg-surface p-5 md:grid-cols-[1.27fr_1fr] md:p-8">
        <Image
          src="/images/bots/registro.webp"
          alt={t.botsSignupAlt}
          width={928}
          height={884}
          className="w-full max-w-[464px] rounded-2xl border border-line"
        />
        <Image
          src="/images/bots/widget.webp"
          alt={t.botsWidgetAlt}
          width={732}
          height={1040}
          className="w-full max-w-[366px] rounded-2xl border border-line"
        />
      </div>

      <div className="mt-9 grid gap-8 md:grid-cols-3">
        {t.botsGroups.map((group) => (
          <div key={group.role}>
            <h4 className="text-lg font-extrabold text-navy">{group.role}</h4>
            <ul className="mt-3 flex flex-col gap-2.5">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] font-medium text-foreground">
                  <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-accent-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {onLanding && (
        <p className="mt-9 rounded-2xl bg-accent-light px-6 py-5 text-[17px] font-bold text-navy">{t.botsProof}</p>
      )}
    </article>
  );
}
