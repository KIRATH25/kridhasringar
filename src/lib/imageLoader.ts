/** Prefixes local images with the GitHub Pages base path (/kridhasringar). Images are already optimised WebP. */
export default function loader({ src }: { src: string; width: number; quality?: number }) {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}

/** Same prefix for non-<Image> assets (audio, CSS backgrounds). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
