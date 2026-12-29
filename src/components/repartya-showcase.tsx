import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { REPARTYA_URL, type Dict } from "@/lib/i18n";
import PlayBadge from "./play-badge";

const LANDING_SHOTS = ["repartya/app-hoy", "repartya/app-ruta", "repartya/app-cobrar"];

/** Bloque destacado de Repartya: lo comparten la landing y la propuesta privada. */
export default function RepartyaShowcase({ t, shots = LANDING_SHOTS }: { t: Dict; shots?: string[] }) {
  return (
    <article
      data-testid="project-card"
      data-project="repartya"
      className="card-shadow overflow-hidden rounded-2xl border border-line bg-white p-6 md:p-10"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="inline-flex items-center gap-[7px] rounded-full bg-[#E7F8F0] px-[13px] py-1.5 text-[12.5px] font-extrabold text-[#067647]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            {t.featBadge}
          </div>
          <h3 className="mt-4 text-[28px] font-extrabold tracking-[-0.02em] text-navy md:text-[34px]">
            {t.featName}
          </h3>
          <div className="mt-1 text-[15px] font-bold text-accent-ink">{t.featTag}</div>
          <p className="mt-3 max-w-[62ch] text-base font-medium leading-relaxed text-muted">{t.featDesc}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PlayBadge small={t.playSmall} label={t.playAlt} />
          <a
            href={REPARTYA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[11px] border border-line px-5 py-[15px] text-[15px] font-bold leading-none text-accent-ink hover:border-accent/50"
          >
            {t.repartyaSiteCta} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* aspect = ratio exacto de la captura, sin recorte */}
      <div className="relative mt-8 aspect-[1425/528] w-full overflow-hidden rounded-2xl border border-line bg-[#F2F4F7]">
        <Image
          src="/images/repartya/web-tablero.webp"
          alt={t.alts["web-tablero"]}
          fill
          sizes="(max-width: 1024px) 100vw, 1120px"
          className="object-cover object-top"
        />
      </div>

      <p className="mt-2 text-right text-[13px] font-medium text-faint">
        {t.mapCredit}{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          © OpenStreetMap
        </a>
      </p>

      <div
        className={`mx-auto mt-6 grid grid-cols-2 gap-3 md:gap-5 ${
          shots.length % 4 === 0 ? "md:grid-cols-4" : "max-w-[820px] md:grid-cols-3"
        }`}
      >
        {shots.map((shot) => (
          <Image
            key={shot}
            src={`/images/${shot}.webp`}
            alt={t.alts[shot.split("/")[1]]}
            width={540}
            height={1200}
            className="w-full rounded-2xl border border-line"
          />
        ))}
      </div>

      <div className="mt-9 grid gap-8 md:grid-cols-3">
        {t.repartyaGroups.map((group) => (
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

      <div className="mt-9 rounded-2xl bg-accent-light px-6 py-5">
        <div className="text-[13px] font-extrabold uppercase tracking-[0.09em] text-accent-ink">{t.caseBadge}</div>
        <p className="mt-2 text-[17px] font-medium text-foreground">
          <strong className="font-extrabold text-navy">{t.caseName}.</strong> {t.caseText}
        </p>
      </div>
    </article>
  );
}
