import Image from "next/image";
import type { Photo } from "@/config/wedding";

type PhotoFrameProps = {
  photo: Photo | null | undefined;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Fill the parent (parent must be positioned) instead of using intrinsic ratio. */
  fill?: boolean;
};

/**
 * Renders a supplied photo, or a quiet, decorative placeholder when none is configured.
 * Placeholders never pretend to be the couple: they are abstract and carry empty alt text.
 */
export function PhotoFrame({ photo, sizes, className = "", imgClassName = "", priority, fill }: PhotoFrameProps) {
  if (!photo) {
    return <PhotoPlaceholder className={className} />;
  }
  const style = { objectPosition: photo.focal ?? "50% 50%" };
  if (fill) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
        style={style}
      />
    );
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full object-cover ${imgClassName} ${className}`}
      style={style}
    />
  );
}

/** `bare` omits the arch motif, for callers that draw their own artwork on top. */
export function PhotoPlaceholder({ className = "", bare }: { className?: string; bare?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`grain absolute inset-0 overflow-hidden bg-wine ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(120% 80% at 70% 20%, rgba(169,130,128,0.22), transparent 60%), radial-gradient(90% 70% at 20% 90%, rgba(58,17,29,0.9), transparent 70%), linear-gradient(160deg, #2a121a 0%, #160e12 60%, #100d10 100%)",
      }}
    >
      {bare ? null : (
        <svg
          className="absolute left-1/2 top-1/2 h-[46%] w-auto -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.14]"
          viewBox="0 0 120 160"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
        >
          <path d="M10 160V60a50 50 0 0 1 100 0v100" />
          <path d="M20 160V62a40 40 0 0 1 80 0v98" />
        </svg>
      )}
    </div>
  );
}
