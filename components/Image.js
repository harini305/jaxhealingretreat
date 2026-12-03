import NextImage from "next/image";

export default function Image({ src, alt, sizes = "100vw", priority = false, className = "" }) {
  return (
    <NextImage
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: "cover" }}
    />
  );
}
