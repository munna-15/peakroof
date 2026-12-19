import type { ReactElement } from "react";
import { Warehouse, Store, HeartPulse, GraduationCap, Building, Factory, Hotel, Landmark, type LucideIcon } from "lucide-react";
import type { IconKey } from "@/config/site";

/** Thin-line service icons filled with the red-to-orange brand gradient. */
const P: Record<IconKey, ReactElement> = {
  building: <><rect x="14" y="26" width="36" height="46" rx="2" /><path d="M20 34h6M30 34h6M20 44h6M30 44h6M20 54h6M30 54h6M36 72V62h8v10" /><path d="M54 30h16l-4-5M70 30l-4 5" /></>,
  hammer: <path d="M40 24l16-12 18 14-10 14-8-4-34 36a6 6 0 0 1-9-9l34-34z" />,
  calendar: <><rect x="14" y="18" width="62" height="56" rx="8" /><path d="M14 34h62M30 12v12M46 12v12M62 12v12" /><circle cx="45" cy="54" r="9" /><path d="M45 41v4M45 63v4M32 54h4M54 54h4" /></>,
  inspect: <><path d="M22 14h26l12 12v14M22 14v58h26" /><path d="M30 38l4 4 8-8M30 54l4 4 6-6" /><circle cx="62" cy="58" r="12" /><path d="M71 67l10 10" /></>,
  droplets: <><path d="M12 50l34-16 34 16-34 16zM12 60l34 16 34-16M12 40l34-16 22 10" /><path d="M26 14c-4 6-6 8-6 11a6 6 0 0 0 12 0c0-3-2-5-6-11z" /></>,
  sun: <><path d="M16 24h58l8 28H8zM28 24l-5 28M45 24v28M62 24l5 28M12 38h72M45 52v22M30 74h30" /></>,
  snow: <><path d="M42 14h12v18H42zM48 32v34M34 66h28l6 8H28z" /><path d="M14 22l8 8M22 22l-8 8M18 20v12M74 36l8 8M82 36l-8 8M78 34v12" /></>,
  siren: <><path d="M46 12l36 62H10z" /><path d="M46 34v20M46 62v4" /></>,
};

export function ServiceIcon({ name, size = 84 }: { name: IconKey; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 92 88" fill="none" stroke="url(#iconGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {P[name]}
    </svg>
  );
}

export function IconGradientDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs><linearGradient id="iconGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="92" y2="88"><stop offset="0" stopColor="#D8243C" /><stop offset="1" stopColor="#F0892B" /></linearGradient></defs>
    </svg>
  );
}

export const industryIcons: Record<string, LucideIcon> = {
  warehouse: Warehouse, store: Store, heart: HeartPulse, school: GraduationCap,
  apartment: Building, factory: Factory, hotel: Hotel, landmark: Landmark,
};
