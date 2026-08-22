import { useState } from "react";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { servicesPage, site } from "@/data/site";
import { Reveal } from "@/components/site/primitives";
import { CardModal } from "@/components/site/CardModal";

/**
 * Fourteen poojans as invitation plates. Each card is given its own corner
 * treatment from a rotating set, so the grid does not read as one card
 * repeated fourteen times, and each opens a dialog carrying its own detail.
 */
const CORNERS = ["jw-pl-a", "jw-pl-b", "jw-pl-c", "jw-pl-d"];

export function PoojanGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const item = open === null ? null : servicesPage.poojans[open]!;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {servicesPage.poojans.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.07} className="h-full">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={`jw-poojan ${CORNERS[i % CORNERS.length]}`}
            >
              <span aria-hidden className="jw-poojan-edge" />

              <span className="flex items-baseline gap-3">
                <span className="font-[family-name:var(--font-util)] text-[11px] font-semibold tracking-[0.2em] text-gold">
                  {p.number}
                </span>
                <span className="font-[family-name:var(--font-util)] text-[10px] uppercase tracking-[0.2em] text-mist">
                  {p.sub}
                </span>
              </span>

              <span className="jw-poojan-title">{p.name}</span>
              <span className="jw-poojan-summary">{p.summary}</span>

              <span className="jw-poojan-foot">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 size={12} aria-hidden />
                  {p.duration}
                </span>
                <span className="jw-poojan-go">
                  {servicesPage.cardCta}
                  <ArrowRight size={12} aria-hidden />
                </span>
              </span>
            </button>
          </Reveal>
        ))}

        {/* the fifteenth cell would otherwise be an empty gap */}
        <Reveal delay={0.14} className="h-full">
          <div className="jw-om-cell">
            <span aria-hidden className="jw-poojan-edge" />
            <span lang="sa" aria-hidden className="jw-om-mark">
              ॐ
            </span>
            <p className="jw-om-line">{servicesPage.omLine}</p>
            <a href={`mailto:${site.email}`} className="jw-om-cta">
              {servicesPage.omCta}
              <ArrowRight size={13} aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>

      <CardModal
        open={item !== null}
        onClose={() => setOpen(null)}
        eyebrow={`POOJAN ${item?.number ?? ""}`}
        title={item?.name ?? ""}
      >
        {item ? (
          <>
            <dl className="mb-7 grid grid-cols-2 gap-4 border-y border-gold/25 py-5">
              <div>
                <dt className="flex items-center gap-2 font-[family-name:var(--font-util)] text-[10px] uppercase tracking-[0.2em] text-mist">
                  <Clock3 size={12} aria-hidden />
                  Runs for
                </dt>
                <dd className="mt-1.5 text-[15px]">{item.duration}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-[family-name:var(--font-util)] text-[10px] uppercase tracking-[0.2em] text-mist">
                  <MapPin size={12} aria-hidden />
                  Performed at
                </dt>
                <dd className="mt-1.5 text-[15px]">{item.setting}</dd>
              </div>
            </dl>

            {item.body.map((b) => (
              <p key={b} className="mb-4 text-[15.5px] leading-[1.75] text-ink/88">
                {b}
              </p>
            ))}

            <p className="mt-6 border-l-2 border-kumkum pl-4 font-[family-name:var(--font-display)] text-[16px] italic text-maroon">
              {item.note}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${item.name}`)}`}
                className="jw-btn-primary"
              >
                Ask about this poojan
              </a>
              <a href={site.phoneHref} className="jw-btn-line">
                {site.phone}
              </a>
            </div>
          </>
        ) : null}
      </CardModal>
    </>
  );
}
