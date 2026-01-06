interface AlphabetCardProps {
  letter: string;
  word: string;
  emoji: string;
  onClick: () => void;
}

const AlphabetCard = ({ letter, word, emoji, onClick }: AlphabetCardProps) => {
  return (
    <button
      onClick={onClick}
      className="game-card hover:shadow-button"
      aria-label={`${letter} for ${word}`}
    >
      <span className="text-4xl font-extrabold text-primary">{letter}</span>
      <span className="text-5xl">{emoji}</span>
      <span className="font-bold text-foreground">{word}</span>
    </button>
  );
};

export default AlphabetCard;
