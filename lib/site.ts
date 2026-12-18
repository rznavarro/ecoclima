export const site = {
  name: "Ecoclima Chiloé",
  domain: "https://ecoclimachiloe.cl",
  phoneDisplay: "+56 9 4417 6050",
  phoneHref: "tel:+56944176050",
  whatsappNumber: "56944176050",
  email: "contacto@ecoclimachiloe.cl",
  address: "Arturo Prat #336, 2do piso, Ancud, Chiloé",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Arturo+Prat+336+Ancud+Chilo%C3%A9",
  facebook: "https://www.facebook.com/profile.php?id=61550635375045",
  instagram: "https://www.instagram.com/ecoclimachiloe/",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
