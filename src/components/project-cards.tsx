import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FOOD_URL, type Dict } from "@/lib/i18n";

const BADGE = {
  live: "bg-[#E7F8F0] text-success",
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

/** Los otros tres productos. DentalOffice va sin imagen: no hay captura real publicable. */
export default function ProjectCards({ t }: { t: Dict }) {
  return (
    <div className="grid items-start gap-6 md:grid-cols-3">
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
              alt={t.foodName}
              fill
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-cover object-left-top"
            />
          </div>
        }
      >
        <a
          href={FOOD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent"
        >
          {t.foodCta} <ArrowUpRight size={16} />
        </a>
      </Card>

      <Card
        id="bots"
        badge={t.proj4Badge}
        tone="live"
        name={t.proj4Name}
        desc={t.proj4Desc}
        media={
          <div className="flex h-[196px] flex-col justify-center gap-1.5 bg-[#ECE5DD] px-5">
            <div className="max-w-[84%] self-end rounded-[9px] rounded-br-[3px] bg-[#D9FDD3] px-2.5 py-1.5 text-[11px] font-medium leading-snug text-[#111B21] shadow-[0_1px_1px_rgba(11,20,26,.13)]">
              {t.bm1}
            </div>
            <div className="max-w-[88%] self-start rounded-[9px] rounded-bl-[3px] bg-white px-2.5 py-1.5 text-[11px] font-medium leading-snug text-[#111B21] shadow-[0_1px_1px_rgba(11,20,26,.13)]">
              {t.bm4}
            </div>
          </div>
        }
      />

      <Card id="dental" badge={t.dentalBadge} tone="soon" name={t.dentalName} desc={t.dentalDesc} />
    </div>
  );
}
