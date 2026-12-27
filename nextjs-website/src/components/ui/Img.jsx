import { imageSizes } from "@/data/image-sizes";

/**
 * Picture that lets the browser pick the smallest file that still looks sharp.
 * `sizes` says how wide the picture is on the page. Pictures load when they are
 * near the screen; use `priority` for the ones visible right away.
 */
export default function Img({ src, sizes = "100vw", priority = false, alt = "", ...props }) {
  const [width, height, ...widths] = imageSizes[src.split("/").pop()] ?? [];
  const sized = src.replace("/images/", "/images/sized/").replace(/\.\w+$/, "");
  const files = widths.map((w) => `${sized}-${w}.webp ${w}w`);
  // The original is only needed when there is no lighter copy of the same size
  if (files.length && !widths.includes(width)) files.push(`${src} ${width}w`);
  const srcSet = files.length ? files.join(", ") : undefined;

  return (
    <img
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      width={width}
      height={height}
      sizes={srcSet && sizes}
      srcSet={srcSet}
      src={src}
      alt={alt}
      {...props}
    />
  );
}
