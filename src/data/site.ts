/**
 * Site-wide settings. Everything marked TODO must come from the client —
 * never invent contact details. See CLIENT-CHECKLIST.md.
 */
export const site = {
  name: "Kridha Sringar",
  nameHi: "कृधा श्रृंगार",
  url: "https://kirath25.github.io/kridhasringar", // GitHub Pages; change when a custom domain is set up
  instagram: {
    handle: "@kridhasringar1107",
    url: "https://www.instagram.com/kridhasringar1107",
  },
  /** International format without "+" or spaces, e.g. "919876543210". TODO: CLIENT_PHONE */
  whatsappNumber: "918376979364",
  email: "", // TODO: CLIENT_EMAIL
  city: "", // TODO: CLIENT_CITY

  /** Feature flags */
  flags: {
    razorpayCheckout: false, // placeholder button only until the client sets up Razorpay
    season: "sardi" as "sardi" | "garmi", // swaps the Sardi Seva / Garmi Seva band
  },
} as const;

export type Season = (typeof site.flags)["season"];
