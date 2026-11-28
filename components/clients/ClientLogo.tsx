import Image from "next/image";
import { assetPath } from "@/lib/paths";
import { cx } from "@/lib/utils";

type ClientLogoProps = {
  src: string;
  alt?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Pad black-background marks on light surfaces */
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
  contained = false,
}: ClientLogoProps) {
  const image = (
    <Image
      src={assetPath(src)}
      alt={alt}
      width={107}
      height={53}
      className={cx("w-auto object-contain", sizeClasses[size], className)}
    />
  );

  if (contained) {
    return (
      <div className="inline-flex items-center rounded-sm bg-ics-black px-3 py-2">
        {image}
      </div>
    );
  }

  return image;
}
