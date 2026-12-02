import Image from "next/image";

// The supplied water-drop artwork, optimized as a real SVG and shared across all pages.
export default function ZarVeraMark({ id, className, size = 48 }: { id: string; className?: string; size?: number }) {
  return <Image id={id} className={className} src="/zarvera-symbol.svg" width={Math.round(size * 416 / 515)} height={size} alt="" aria-hidden="true" unoptimized loading="eager" />;
}
