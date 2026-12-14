import Image from "next/image";

/** A kalligrafikus „Hangonyi Pizzéria” logó (vektorizálva a régi oldal logójából) */
export function Logo({ tone = "brand", className = "" }: { tone?: "brand" | "light"; className?: string }) {
  return (
    <Image
      src={tone === "light" ? "/images/logo-light.svg" : "/images/logo.svg"}
      alt="Hangonyi Pizzéria"
      width={820}
      height={218}
      unoptimized
      className={className}
    />
  );
}
