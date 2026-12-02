/**
 * Utsav Collection (§4.9): each festival card shows one of the real poshak.
 * ⚠ TODO: verify dates each year. Dates are approximate (they follow the Hindu calendar).
 */
import { byId, type Product } from "./products";

export type Utsav = {
  key: string;
  festival: string;
  festivalHi: string;
  /** soft backdrop colour behind the poshak in the arch */
  tint: string;
  discount?: number;
  product: Product;
  /** ISO dates (YYYY-MM-DD). TODO: verify dates each year */
  dates: string[];
};

export const utsavs: Utsav[] = [
  { key: "basant", festival: "Basant Panchami", festivalHi: "बसंत पंचमी", tint: "#F6D76B", product: byId(1), dates: ["2027-02-11", "2028-01-31"] },
  { key: "holi", festival: "Holi", festivalHi: "होली", tint: "#F4A6C6", discount: 10, product: byId(8), dates: ["2027-03-22", "2028-03-11"] },
  { key: "teej", festival: "Hariyali Teej", festivalHi: "हरियाली तीज", tint: "#B9DB8A", product: byId(9), dates: ["2027-08-06", "2028-07-25"] },
  { key: "jhulan", festival: "Jhulan Utsav", festivalHi: "झूलन उत्सव", tint: "#8FD3D6", product: byId(10), dates: ["2027-08-14", "2028-08-02"] },
  { key: "janmashtami", festival: "Janmashtami", festivalHi: "जन्माष्टमी", tint: "#F2C66A", discount: 10, product: byId(11), dates: ["2027-08-25", "2028-08-13"] },
  { key: "radhashtami", festival: "Radhashtami", festivalHi: "राधाष्टमी", tint: "#CDB5E2", product: byId(5), dates: ["2027-09-08", "2028-08-28"] },
  { key: "navratri", festival: "Navratri", festivalHi: "नवरात्रि", tint: "#F29A9A", discount: 8, product: byId(12), dates: ["2027-04-07", "2027-09-30", "2028-03-27"] },
  { key: "diwali", festival: "Diwali", festivalHi: "दिवाली", tint: "#E9C46A", discount: 12, product: byId(7), dates: ["2027-10-29", "2028-10-17"] },
];

/** Days to allow for making + shipping before a festival (TODO: confirm with client). */
export const ORDER_LEAD_DAYS = 15;

const DAY = 86400000;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** The next upcoming festival from today, with countdown and order-by date. */
export function nextUtsav(today = new Date()) {
  const t0 = startOfDay(today).getTime();
  let best: { index: number; date: Date; days: number } | null = null;
  utsavs.forEach((u, index) => {
    for (const iso of u.dates) {
      const [y, m, d] = iso.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      const days = Math.round((date.getTime() - t0) / DAY);
      if (days >= 0 && (!best || days < best.days)) best = { index, date, days };
    }
  });
  if (!best) return null;
  const b = best as { index: number; date: Date; days: number };
  const orderBy = new Date(b.date.getTime() - ORDER_LEAD_DAYS * DAY);
  return { ...b, orderBy, utsav: utsavs[b.index] };
}
