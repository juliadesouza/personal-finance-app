import { useState } from "react";
import { ImageOff } from "lucide-react";

interface WishlistImageProps {
  src?: string | null;
  alt: string;
}

/** The item's image, or a placeholder when there is no URL or it fails to load. */
export function WishlistImage({ src, alt }: WishlistImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`No image for ${alt}`}
        className="flex h-full w-full items-center justify-center text-muted-foreground"
      >
        <ImageOff className="size-8" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-contain"
      onError={() => setFailedSrc(src)}
    />
  );
}
