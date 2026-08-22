import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Facebook, Link2, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Kicker, Masthead, Section, StampFrame } from "@/components/site/primitives";
import { FORM_ENDPOINT, contactPage, images, meta, site, socials } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: meta.contact.title },
      { name: "description", content: meta.contact.description },
      { property: "og:title", content: meta.contact.title },
      { property: "og:description", content: meta.contact.description },
      { property: "og:image", content: images.celebration.src },
      { name: "twitter:image", content: images.celebration.src },
    ],
  }),
  component: ContactRoute,
});

const iconFor = (name: string) => {
  switch (name) {
    case "facebook":
      return Facebook;
    case "youtube":
      return Youtube;
    case "linkedin":
      return Linkedin;
    default:
      return Link2;
  }
};

function Field({
  id,
  label,
  type = "text",
  required,
  textarea,
  options,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  options?: readonly string[];
}) {
  const [value, setValue] = useState("");
  const floated = value.length > 0;

  const shared =
    "peer w-full border-0 border-b border-mist/50 bg-card px-1 pb-2 pt-6 text-ink outline-none transition-colors duration-300 focus:border-kumkum";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-1 origin-left font-util text-[13px] text-mist transition-all duration-300 peer-focus:-translate-y-[22px] peer-focus:scale-[0.8] ${
          floated ? "-translate-y-[22px] scale-[0.8]" : "translate-y-[18px]"
        }`}
      >
        {label}
        {required ? " *" : ""}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={4}
          required={required}
          aria-required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={shared}
        />
      ) : options ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={shared}
        >
          <option value="" />
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          aria-required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={shared}
        />
      )}
    </div>
  );
}

function ContactRoute() {
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <Masthead
        kicker={contactPage.kicker}
        title={contactPage.h1}
        line={contactPage.line}
        crumb="Contact"
      />

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <StampFrame tone="card" hairline>
              <ul className="space-y-5 p-9 font-util text-[13px]">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-kumkum" aria-hidden />
                  <a href={site.phoneHref} className="hover:text-kumkum">
                    Call {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-kumkum" aria-hidden />
                  <a href={`mailto:${site.email}`} className="hover:text-kumkum">
                    Email {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-kumkum" aria-hidden />
                  Based {site.location}
                </li>
                <li className="flex flex-wrap gap-4 pt-3">
                  {socials.map((s) => {
                    const Icon = iconFor(s.icon);
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-kumkum"
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                      </a>
                    );
                  })}
                </li>
              </ul>
            </StampFrame>

            <img
              src={images.celebration.src}
              alt={images.celebration.alt}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              className="w-full border border-gold/40 object-cover"
            />
          </div>

          <div className="lg:col-span-7">
            {/* The form sits inside a printed card, so it reads as an
                invitation reply rather than a web form on a page. */}
            <div className="jw-form-card">
              <span aria-hidden className="jw-form-edge" />

              <div className="jw-form-body">
                {state === "sent" ? (
                  <>
                    <p lang="sa" aria-hidden className="jw-form-om">
                      ॐ
                    </p>
                    <p
                      role="status"
                      aria-live="polite"
                      className="font-display text-[1.5rem] italic text-kumkum"
                    >
                      {contactPage.success}
                    </p>
                  </>
                ) : (
                  <form onSubmit={onSubmit}>
                    <Kicker>Send a message</Kicker>
                    <h2 className="mt-4 font-display text-[26px] leading-[1.2]">
                      {contactPage.formHeading}
                    </h2>

                    <span aria-hidden className="jw-card-divider">
                      <span />
                      <i />
                      <span />
                    </span>

                    <div className="grid gap-x-7 gap-y-1 sm:grid-cols-2">
                      <Field id="name" label={contactPage.fields.name} required />
                      <Field id="email" label={contactPage.fields.email} type="email" required />
                      <Field id="phone" label={contactPage.fields.phone} type="tel" />
                      <Field id="date" label={contactPage.fields.date} type="date" />
                      <Field id="city" label={contactPage.fields.city} />
                      <Field
                        id="ceremony"
                        label={contactPage.fields.type}
                        options={contactPage.ceremonyTypes}
                      />
                    </div>

                    <div className="mt-1">
                      <Field id="message" label={contactPage.fields.message} textarea />
                    </div>

                    {state === "error" ? (
                      <p role="alert" className="mt-5 text-[14.5px] text-kumkum">
                        {contactPage.error}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={state === "loading"}
                      className="jw-btn-primary mt-8 w-full"
                    >
                      {state === "loading" ? "Sending" : contactPage.submit}
                    </button>

                    <p className="mt-4 text-center text-[12px] leading-relaxed text-mist">
                      {contactPage.privacy}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
