// Math.cos / Math.sin can differ in the last digit between Node (server render) and the browser,
// which breaks hydration of SVG coordinates. Rounding to 9 decimals makes both sides identical.
const R = 1e9;
export const cos = (a: number) => Math.round(Math.cos(a) * R) / R;
export const sin = (a: number) => Math.round(Math.sin(a) * R) / R;
export const hypot = (x: number, y: number) => Math.sqrt(x * x + y * y);
