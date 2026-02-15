import { cn } from "@/lib/utils";

type RiskLevel = "low" | "medium" | "high";

const RiskBadge = ({ level }: { level: RiskLevel }) => {
  const config = {
    low: { label: "Low Risk", className: "risk-low", icon: "🟢" },
    medium: { label: "Medium Risk", className: "risk-medium", icon: "🟡" },
    high: { label: "High Risk", className: "risk-high", icon: "🔴" },
  };
  const c = config[level];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", c.className)}>
      {c.icon} {c.label}
    </span>
  );
};

export default RiskBadge;
