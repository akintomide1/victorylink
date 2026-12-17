import { Clock3, Heart, ShieldCheck } from "lucide-react";
import Reveal from "../common/Reveal";
const items = [
  {
    icon: Heart,
    title: "Care that feels personal",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    icon: ShieldCheck,
    title: "People you can trust",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    icon: Clock3,
    title: "Here when you need us",
    text: "Flexible support and dependable communication.",
  },
];
export default function FeatureStrip() {
  return (
    <div className="container feature-strip">
      {items.map((item, i) => (
        <Reveal
          className={`feature-tile feature-tile--${i + 1}`}
          delay={i * 100}
          key={item.title}
        >
          <span className="feature-icon">
            <item.icon />
          </span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
          <span className="feature-index">0{i + 1}</span>
        </Reveal>
      ))}
    </div>
  );
}
