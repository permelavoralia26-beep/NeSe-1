import { SITE_URL, salon } from "./salon";

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/** Meta di una pagina: title (max 60), description (max 155), canonical e anteprima social. */
export function pageHead({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "it_IT" },
      { property: "og:site_name", content: salon.name },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Riflessi, parrucchiere a Carignano" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Dati strutturati HairSalon: solo dati veri. Orari, coordinate e social si aggiungono quando arrivano. */
export function hairSalonJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${SITE_URL}/#salone`,
    name: salon.name,
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    logo: `${SITE_URL}/icon-512.png`,
    telephone: salon.phoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress: salon.address,
      postalCode: salon.postalCode,
      addressLocality: salon.locality,
      addressRegion: salon.region,
      addressCountry: "IT",
    },
    hasMap: salon.mapLink,
    areaServed: "Carignano",
  };
  if (salon.legalName) data["legalName"] = salon.legalName;
  if (salon.vat) data["vatID"] = salon.vat;
  if (salon.email) data["email"] = salon.email;
  if (salon.social.length) data["sameAs"] = salon.social;
  if (salon.hours) data["openingHours"] = salon.hours.map((h) => `${h.day} ${h.time}`);
  return JSON.stringify(data);
}
