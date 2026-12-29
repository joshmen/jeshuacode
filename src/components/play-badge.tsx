import { PLAY_URL } from "@/lib/i18n";

/** Insignia de Google Play. Solo Android: no hay app de iOS. */
export default function PlayBadge({ small, label }: { small: string; label: string }) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${small} Google Play. ${label}`}
      data-testid="play-badge"
      className="inline-flex items-center gap-3 rounded-[11px] bg-[#101828] px-5 py-2.5 text-left text-white transition-all hover:-translate-y-px hover:bg-black"
    >
      <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
        <path d="M1 1.5 12.6 12 1 22.5Z" fill="#32BBFF" />
        <path d="M1 1.5 16.4 8.6 12.6 12Z" fill="#32DA8C" />
        <path d="M1 22.5 16.4 15.4 12.6 12Z" fill="#F0364A" />
        <path d="M16.4 8.6 21 12l-4.6 3.4L12.6 12Z" fill="#FFC900" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-white/75">{small}</span>
        <span className="mt-1 text-[18px] font-bold">Google Play</span>
      </span>
    </a>
  );
}
