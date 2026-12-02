export const siteConfig = {
  name: "ZarVera",
  domain: "https://apnaab.com",
  plannedCustomDomain: "https://apnaab.com",
  whatsappNumber: "923468889433",
  whatsappDisplay: "+92 346 888 9433",
  minimumOrder: 500,
  location: "Peshawar, Pakistan",
  tagline: "Pure In Every Drop",
};

export function whatsappUrl(message?: string) {
  const base = "https://wa.me/" + siteConfig.whatsappNumber;
  return message ? base + "?text=" + encodeURIComponent(message) : base;
}
