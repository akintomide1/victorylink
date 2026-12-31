import * as Icons from "lucide-react";
export function ServiceIcon({ name = "HeartHandshake" }) {
  const Icon = Icons[name] || Icons.HeartHandshake;
  return (
    <span className="service-icon">
      <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
    </span>
  );
}
