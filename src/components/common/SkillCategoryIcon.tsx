import {
  Code2,
  Database,
  FlaskConical,
  Globe,
  Laptop,
  Palette,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import type { SkillCategory } from "../../data/skills";

const icons: Record<string, typeof Globe> = {
  Languages: Code2,
  Frontend: Globe,
  Backend: Server,
  Database: Database,
  "Testing & API": FlaskConical,
  "DevOps & Monitoring": Terminal,
  "Design & Delivery": Palette,
  Tools: Wrench,
  Programming: Code2,
  Other: Laptop,
};

export default function SkillCategoryIcon({
  category,
  size = 28,
  bare = false,
}: {
  category: SkillCategory;
  size?: number;
  bare?: boolean;
}) {
  const Icon = icons[category.title] ?? Globe;

  if (bare) {
    return <Icon size={size} color={category.iconColor} strokeWidth={2} />;
  }

  return (
    <div className={`rounded-xl p-3 ${category.iconBg}`}>
      <Icon size={size} color={category.iconColor} strokeWidth={2} />
    </div>
  );
}
