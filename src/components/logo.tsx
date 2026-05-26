import Image from "next/image";
import { cn } from "@/lib/cn";

const RATIO = 384 / 75;

type LogoProps = {
  variant?: "default" | "compact";
  className?: string;
};

export function Logo({ variant = "default", className }: LogoProps) {
  const height = variant === "compact" ? 22 : 36;
  const width = Math.round(height * RATIO);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm bg-accent px-3 py-1.5",
        className,
      )}
    >
      <Image
        src="/logo_branca.svg"
        alt="Rede Pedra Branca"
        width={width}
        height={height}
        priority
        className="block"
      />
    </span>
  );
}
