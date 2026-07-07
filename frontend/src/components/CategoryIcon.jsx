import { Waves, Mountain, Landmark, Sparkles } from "lucide-react";

export default function CategoryIcon({ category, className }) {
  if (category === "Beach") return <Waves className={className} />;
  if (category === "Mountain") return <Mountain className={className} />;
  if (category === "Cultural") return <Landmark className={className} />;
  return <Sparkles className={className} />;
}
