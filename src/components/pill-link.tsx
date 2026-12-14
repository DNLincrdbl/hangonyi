import Link from "next/link";

type Variant = "dark" | "light" | "red" | "honey";

/*
 * dark: sötét kitöltés világos felületen
 * light: vékony keret (világos felületen sötét, sötéten világos szöveggel a "honey")
 * red: a fő gomb, sárgaréz kitöltés
 * honey: keretes gomb sötét felületen
 */
const styles: Record<Variant, string> = {
  dark: "bg-csoki text-krem hover:bg-csoki-3",
  light: "border border-current/30 text-current hover:bg-current/8",
  red: "bg-tornac text-csoki hover:bg-krem",
  honey: "border border-krem/40 text-krem hover:border-krem hover:bg-krem/8",
};

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;

export function PillLink({
  href,
  children,
  variant = "dark",
  icon: Icon,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: IconType;
  className?: string;
}) {
  const inner = (
    <>
      {Icon && <Icon className="size-4" strokeWidth={1.5} aria-hidden />}
      {children}
    </>
  );
  const cls = `inline-flex h-13 items-center justify-center gap-2.5 px-7 text-[15px] font-medium tracking-[0.02em] transition-colors duration-300 ${styles[variant]} ${className}`;
  if (/^(tel:|mailto:|https?:|\/.*\.pdf$)/.test(href)) {
    const ext = href.startsWith("http") || href.endsWith(".pdf");
    return (
      <a href={href} className={cls} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
