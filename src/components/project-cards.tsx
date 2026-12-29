import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { FOOD_URL, type Dict } from "@/lib/i18n";
import { DENTAL_MARK_SRC } from "@/lib/dental-office";

const BADGE = {
  live: "bg-[#E7F8F0] text-[#067647]",
  soon: "bg-[#FEF0C7] text-[#B54708]",
};

function Card({
  id,
  badge,
  tone,
  name,
  desc,
  media,
  children,
}: {
  id: string;
  badge: string;
  tone: keyof typeof BADGE;
  name: string;
  desc: string;
  media?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <article
      data-testid="project-card"
      data-project={id}
      className="card-shadow flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
    >
      {media}
      <div className="px-7 pb-[30px] pt-[26px]">
        <span className={`inline-flex rounded-full px-[11px] py-[5px] text-xs font-extrabold ${BADGE[tone]}`}>
          {badge}
        </span>
        <h3 className="mt-3.5 text-[21px] font-extrabold tracking-[-0.01em] text-navy">{name}</h3>
        <p className="mt-[9px] text-[15px] font-medium leading-relaxed text-muted">{desc}</p>
        {children}
      </div>
    </article>
  );
}

/** Food y Dental Office. La captura de Dental Office es del sistema en pruebas, con datos de demostración. */
export default function ProjectCards({ t }: { t: Dict }) {
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <Card
        id="food"
        badge={t.foodBadge}
        tone="soon"
        name={t.foodName}
        desc={t.foodDesc}
        media={
          <div className="relative h-[196px] bg-[#F2F4F7]">
            <Image
              src="/images/repartya-food-web.webp"
              alt={t.alts.food}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover object-left-top"
            />
          </div>
        }
      >
        <a
          href={FOOD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink"
        >
          {t.foodCta} <ArrowUpRight size={16} />
        </a>
      </Card>

      <Card
        id="dental"
        badge={t.dentalBadge}
        tone="soon"
        name={t.dentalName}
        desc={t.dentalDesc}
        media={
          <div className="relative h-[196px] bg-[#F1F8F9]">
            <Image
              src="/images/dental-office/agenda-tarjeta.webp"
              alt={t.alts.dental}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover object-top"
            />
            <Image
              src={DENTAL_MARK_SRC}
              alt=""
              width={48}
              height={48}
              className="absolute bottom-3 right-3 h-12 w-12 rounded-[12px] shadow-lg"
            />
          </div>
        }
      >
        <ul className="mt-4 grid gap-x-5 gap-y-2 sm:grid-cols-2">
          {t.dentalItems.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[14px] font-medium text-foreground">
              <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-accent-ink" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          href="/dental-office"
          className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink"
        >
          {t.dentalCta} <ArrowUpRight size={16} />
        </Link>
      </Card>
    </div>
  );
}
