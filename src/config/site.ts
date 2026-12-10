export const site = {
  name: "FormatBro",
  description:
    "Servis format Windows untuk laptop & PC — datang ke tempat anda. Format & reset Windows, install software, driver dan troubleshoot. Booking terus di WhatsApp.",
  whatsapp: "https://wa.me/601110709875",
  // Domain utama. Set NEXT_PUBLIC_SITE_URL di Vercel bila dah ada domain sendiri.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://formatbro-landing-page.vercel.app"),
  // Masukkan URL penuh (https://...) untuk aktifkan. Yang `null` tak dipaparkan.
  socials: [
    { name: "Instagram", url: null },
    { name: "Threads", url: null },
    { name: "TikTok", url: null },
    { name: "Facebook", url: null },
  ] as { name: SocialName; url: string | null }[],
};

export type SocialName = "WhatsApp" | "Instagram" | "Threads" | "TikTok" | "Facebook";

/** WhatsApp link with a prefilled message. */
export function waLink(message?: string) {
  return message
    ? `${site.whatsapp}?text=${encodeURIComponent(message)}`
    : site.whatsapp;
}
