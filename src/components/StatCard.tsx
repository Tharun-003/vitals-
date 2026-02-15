import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: "blue" | "lavender" | "green" | "red" | "yellow";
}

const colorMap = {
  blue: "bg-medical-blue-light text-medical-blue",
  lavender: "bg-medical-lavender-light text-medical-lavender",
  green: "bg-medical-green-light text-medical-green",
  red: "bg-medical-red-light text-medical-red",
  yellow: "bg-medical-yellow-light text-medical-yellow",
};

const StatCard = ({ title, value, icon: Icon, color = "blue" }: StatCardProps) => (
  <div className="medical-card p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
      </div>
      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorMap[color]}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

export default StatCard;
