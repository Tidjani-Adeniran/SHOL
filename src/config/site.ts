function getPublicOrigin() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) return undefined;

  const url = new URL(configuredUrl);
  const isLocalHttp = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
  if ((url.protocol !== "https:" && !isLocalHttp) || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path, query, or fragment.");
  }

  return url.origin;
}

export const siteConfig = {
  name: "Simplice House of Languages",
  shortName: "SHOL",
  publicOrigin: getPublicOrigin(),
  phone: "+233 30 396 6615",
  phoneHref: "tel:+233303966615",
  whatsapp: "+233 54 222 3107",
  whatsappUrl: "https://wa.me/233542223107",
  address: "Behind Pink FM, Kasoa, Ghana",
  locales: ["en", "fr", "de"] as const,
  defaultLocale: "en" as const,
};
