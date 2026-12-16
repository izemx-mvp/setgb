import { useState } from "react";
import { Icon } from "@/components/icons";
import { availableImages } from "@/data/available-images";

const available = new Set(availableImages);

export const hasImage = (src: string) => available.has(src);

/** Photo slot: shows public/<src> when the file exists, a blueprint placeholder otherwise. */
export function SiteImage({
  src,
  alt,
  icon,
  width = 1200,
  height = 900,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  icon: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}) {
  // Safety net: a listed photo that fails to load still falls back to the placeholder.
  const [failed, setFailed] = useState(false);
  if (hasImage(src) && !failed) {
    return (
      <div className={`site-image ${className}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }
  return (
    <div className={`site-image site-image-placeholder ${className}`} aria-hidden="true">
      <span className="site-image-icon">
        <Icon name={icon} size={34} />
      </span>
    </div>
  );
}
