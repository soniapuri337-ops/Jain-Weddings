import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { ceremonyEnquiry, site } from "@/data/site";
import { CardModal } from "@/components/site/CardModal";

/**
 * A small invitation card attached to each of the three ceremony rows on the
 * homepage, so a reader can act at the moment they are interested rather than
 * scrolling to the bottom of the page to find a form.
 */
export function CeremonyEnquiry({ number, title }: { number: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const close = () => {
    setOpen(false);
    window.setTimeout(() => setSent(false), 300);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    const body = [
      `Ceremony: ${number}. ${title}`,
      "",
      `Name: ${g("name")}`,
      `Reply to: ${g("email")}`,
      `Wedding date: ${g("date") || "not decided yet"}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Enquiry: ${title}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="jw-cer-cta">
        <span aria-hidden className="jw-cer-cta-edge" />
        <span className="jw-cer-cta-label">
          {ceremonyEnquiry.cta}
          <ArrowRight size={13} aria-hidden />
        </span>
        <span className="sr-only">, {title}</span>
      </button>

      <CardModal open={open} onClose={close} eyebrow={ceremonyEnquiry.eyebrow} title={title}>
        {sent ? (
          <p role="status" aria-live="polite" className="text-[15px] leading-relaxed">
            {ceremonyEnquiry.sent}
          </p>
        ) : (
          <>
            <p className="text-[15px] leading-[1.75] text-ink/85">
              {ceremonyEnquiry.notes[number] ?? ceremonyEnquiry.intro}
            </p>

            <form onSubmit={onSubmit} className="mt-6">
              <label className="jw-inv-field">
                <span>{ceremonyEnquiry.nameLabel}</span>
                <input name="name" required autoComplete="name" />
              </label>
              <div className="grid gap-x-6 sm:grid-cols-2">
                <label className="jw-inv-field">
                  <span>{ceremonyEnquiry.emailLabel}</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                  />
                </label>
                <label className="jw-inv-field">
                  <span>{ceremonyEnquiry.dateLabel}</span>
                  <input name="date" type="date" />
                </label>
              </div>

              <button type="submit" className="jw-btn-primary mt-7 w-full">
                {ceremonyEnquiry.submit}
              </button>
              <button
                type="button"
                onClick={close}
                className="mt-3 w-full font-[family-name:var(--font-util)] text-[11px] uppercase tracking-[0.18em] text-mist transition-colors hover:text-ink"
              >
                {ceremonyEnquiry.cancel}
              </button>
            </form>
          </>
        )}
      </CardModal>
    </>
  );
}
