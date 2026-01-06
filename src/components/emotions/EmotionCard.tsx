interface EmotionCardProps {
  emoji: string;
  name: string;
  color: string;
  isSelected: boolean;
  onClick: () => void;
  delay?: number;
}

const EmotionCard = ({ emoji, name, color, isSelected, onClick, delay = 0 }: EmotionCardProps) => {
  return (
    <button
      onClick={onClick}
      className={`
        emotion-card animate-pop-in opacity-0
        ${color}
        ${isSelected ? "ring-4 ring-primary scale-110" : ""}
      `}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
      aria-label={`I feel ${name}`}
      aria-pressed={isSelected}
    >
      <span className="text-5xl">{emoji}</span>
      <span className="font-bold text-foreground">{name}</span>
    </button>
  );
};

export default EmotionCard;
