import Image from "next/image";

type FounderMediaProps = { imageSrc?: string; alt?: string };

export function FounderMedia({ imageSrc, alt = "Andrzej Kroczewski, twórca Mission Offline" }: FounderMediaProps) {
  if (imageSrc) return <Image src={imageSrc} alt={alt} fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />;
  return <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,#dbe8f4,#a9bfd2)]" role="img" aria-label="Miejsce na zdjęcie założyciela">
    <div className="text-center text-navy/65">
      <svg viewBox="0 0 120 120" className="mx-auto mb-5 size-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="43" r="25" fill="currentColor" opacity=".32" />
        <path d="M20 110c3-27 17-42 40-42s37 15 40 42" fill="currentColor" opacity=".32" />
        <circle cx="60" cy="60" r="55" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" opacity=".35" />
      </svg>
      <p className="text-xs font-extrabold tracking-[.16em] uppercase">Miejsce na zdjęcie założyciela</p>
    </div>
  </div>;
}
