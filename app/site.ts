export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@helion.agency";
export const contactLink = `mailto:${contactEmail}?subject=Project%20inquiry%20for%20Helion`;

export const navigation = [
  { label: "Products", href: "#products" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "AI Consulting", href: "#consulting" },
  { label: "About", href: "#about" },
];
