import { site } from "@/data/site";

/**
 * Builds a wa.me link. When the client number is not set yet (TODO: CLIENT_PHONE),
 * wa.me/?text= still opens WhatsApp and lets the buyer pick the chat.
 */
export function waLink(message: string) {
  const base = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const greeting = "Radhe Radhe 🙏";
