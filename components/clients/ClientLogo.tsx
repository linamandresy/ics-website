import Image from "next/image";
import { assetPath } from "@/lib/paths";
import { cx } from "@/lib/utils";

type ClientLogoProps = {
  src: string;
  alt?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  /**
   * Solid plate behind the mark for readable contrast.
   * - dark: black plate for light/transparent marks
   * - light: white plate with a hairline border for dark marks / light artwork
   * - omit: no plate (caller already provides a contrasting surface)
   */
  plate?: "dark" | "light";
  /** @deprecated Prefer `plate="dark"`. Kept for PartnerSection callers. */
  contained?: boolean;
};

const sizeClasses = {
  sm: "h-7 max-h-7",
  md: "h-9 max-h-9",
  lg: "h-11 max-h-11",
} as const;

export function ClientLogo({
  src,
  alt = "",
  className,
  size = "md",
  plate,
  contained = false,
}: ClientLogoProps) {
  const resolvedPlate = plate ?? (contained ? "dark" : undefined);

  const image = (
    <Image
      src={assetPath(src)}
      alt={alt}
      width={107}
      height={53}
      className={cx(
        "w-auto object-contain",
        sizeClasses[size],
        !resolvedPlate && className,
      )}
    />
  );

  if (resolvedPlate === "dark") {
    return (
      <div
        className={cx(
          "inline-flex items-center rounded-sm bg-ics-black px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]",
          className,
        )}
      >
        {image}
      </div>
    );
  }

  if (resolvedPlate === "light") {
    return (
      <div
        className={cx(
          "inline-flex items-center rounded-sm bg-white px-3 py-2 shadow-[inset_0_0_0_1px_var(--ics-line)]",
          className,
        )}
      >
        {image}
      </div>
    );
  }

  return image;
}
