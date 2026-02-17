import Link from "next/link";

export default function Logo({ size = "text-2xl" }: { size?: string }) {
  return (
    <Link href="/library" className={`${size} no-underline`}>
      <span
        style={{
          fontFamily: "var(--font-lora), Lora, Georgia, serif",
          fontStyle: "italic",
          fontWeight: 700,
          color: "var(--terracotta)",
        }}
      >
        F
      </span>
      <span
        style={{
          fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
          fontWeight: 300,
          color: "var(--ink)",
        }}
      >
        olio
      </span>
    </Link>
  );
}
