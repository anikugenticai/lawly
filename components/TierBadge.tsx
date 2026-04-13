import { Tier } from "@/lib/mockData";

const config: Record<Tier, string> = {
  Bronze: "bg-orange-50 text-orange-700 border border-orange-200",
  Silver: "bg-slate-100 text-slate-600 border border-slate-200",
  Gold: "bg-yellow-50 text-yellow-700 border border-yellow-200",
  Platinum: "bg-violet-50 text-violet-700 border border-violet-200",
};

export default function TierBadge({ tier }: { tier: Tier }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config[tier]}`}
    >
      {tier}
    </span>
  );
}
