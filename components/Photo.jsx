import Image from "next/image";

// One way to show a real photo everywhere: next/image gives each visitor a
// right-sized AVIF/WebP version, reserves the space (no layout shift) and
// lazy-loads anything below the fold. `fill` mode covers its parent box
// (.room-art, .split-art, ...), which must be position: relative.
//
// sizes: how wide the photo is on screen — keeps phones from downloading
// desktop-sized files. priority: only for the one photo at the top of a page.
export default function Photo({ photo, sizes = "(min-width: 860px) 50vw, 100vw", priority = false, className = "photo", fill = true, alt }) {
  if (!photo) return null;
  const common = {
    src: photo.src,
    alt: alt ?? photo.alt,
    sizes,
    priority,
    className,
    quality: 78,
  };
  if (fill) return <Image {...common} fill />;
  return <Image {...common} width={photo.width} height={photo.height} />;
}
