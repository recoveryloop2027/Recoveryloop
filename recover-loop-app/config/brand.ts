// Brand settings in one place. Colours live in app/globals.css (@theme).
export const brand = {
  name: "Recovery Loop",
  tagline: "Keep recovery going between sessions",
  description:
    "Recovery Loop helps sports and massage therapists keep clients on track between sessions, and gives clients a Recovery Passport they own.",
  siteUrl: "https://recoveryloop.co.uk",
  // Where "Register interest" and "Notify me" emails are sent. Change it here only.
  contactEmail: "hello@recoveryloop.co.uk",
};

/** A ready-made email link, e.g. mailto("Join Recovery Loop", "Hi, ..."). */
export function mailto(subject: string, body?: string) {
  const q = [`subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join("&");
  return `mailto:${brand.contactEmail}?${q}`;
}
