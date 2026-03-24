import { Star } from "lucide-react";
import { useReward } from "@/contexts/RewardContext";

const StarCounter = () => {
  const { totalStars } = useReward();

  return (
    <div className="inline-flex items-center gap-2 bg-success/20 rounded-full px-5 py-2 shadow-soft">
      <Star className="w-6 h-6 text-success fill-success" />
      <span className="text-lg font-bold text-success-foreground">{totalStars}</span>
    </div>
  );
};

export default StarCounter;
