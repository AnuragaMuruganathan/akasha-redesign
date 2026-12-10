/**
 * Full-bleed photo with a phone-sized copy. Files live in /public/images as
 * `<name>.webp` (1920px) and `<name>-m.webp` (828px).
 */
export default function Pic({
  name,
  alt,
  className,
  pos = "50% 50%",
  priority = false,
}: {
  name: string;
  alt: string;
  className?: string;
  pos?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={`/images/${name}-m.webp`} />
      <img
        src={`/images/${name}.webp`}
        alt={alt}
        width={1920}
        height={1080}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
        style={{ objectFit: "cover", objectPosition: pos }}
      />
    </picture>
  );
}
