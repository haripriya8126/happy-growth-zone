interface NumberCardProps {
  number: number;
  emoji: string;
  onClick: () => void;
}

const NumberCard = ({ number, emoji, onClick }: NumberCardProps) => {
  const visualItems = Array(number).fill(emoji);
  
  return (
    <button
      onClick={onClick}
      className="game-card hover:shadow-button min-h-[200px]"
      aria-label={`Number ${number}`}
    >
      <span className="text-5xl font-extrabold text-secondary-foreground bg-secondary rounded-full w-16 h-16 flex items-center justify-center">
        {number}
      </span>
      <div className="flex flex-wrap justify-center gap-1 max-w-[120px]">
        {visualItems.map((item, index) => (
          <span key={index} className="text-2xl">{item}</span>
        ))}
      </div>
    </button>
  );
};

export default NumberCard;
