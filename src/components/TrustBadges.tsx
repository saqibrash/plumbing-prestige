import { Clock, Droplets, Star, Waves, Wrench } from "lucide-react";

const items = [
  { icon: Clock, label: "24/7 Emergency Service" },
  { icon: Droplets, label: "Leaks & Burst Pipes" },
  { icon: Waves, label: "Blocked Drains & Toilets" },
  { icon: Star, label: "Google Reviewed" },
  { icon: Wrench, label: "Tap & Pipe Repairs" },
];

export const TrustBadges = ({ variant = "light" }: { variant?: "light" | "dark" }) => (
  <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-3 ${variant === "dark" ? "text-primary-foreground/85" : "text-primary"}`}>
    {items.map((it) => (
      <div key={it.label} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider md:text-sm">
        <it.icon className="h-4 w-4 text-accent" />
        {it.label}
      </div>
    ))}
  </div>
);
export default TrustBadges;