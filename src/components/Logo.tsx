import { site } from "@/config/site";

export default function Logo({ onDark = false }: { onDark?: boolean }) {
  const c = onDark ? "#fff" : "#04386B";
  return (
    <span className="flex items-center gap-2.5">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
        <path d="M3 33 20 9l17 24" fill="none" stroke={c} strokeWidth="5" strokeLinejoin="round" />
        <path d="M11 33 20 21l9 12z" fill="#D8243C" />
      </svg>
      <span className="font-display text-[26px] font-extrabold leading-none tracking-tight" style={{ color: c }}>{site.brand.name}</span>
    </span>
  );
}
