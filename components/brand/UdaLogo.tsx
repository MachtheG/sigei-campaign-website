import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The official UDA logo, as supplied: never recoloured or cropped, and on white
 * only (never on the yellow or green bands). Keep clear space around it at least
 * the height of its "UDA" letters (about 14% of its size).
 */
export function UdaLogo({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/images/bomet/uda-logo.png"
      alt="United Democratic Alliance (UDA)"
      width={size}
      height={size}
      sizes={`${size}px`}
      className={cn("size-10 shrink-0 bg-white", className)}
    />
  );
}
