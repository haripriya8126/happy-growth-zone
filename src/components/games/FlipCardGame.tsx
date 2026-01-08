import { useState, useEffect } from "react";

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

// Simple 4-6 card game (2-3 pairs)
const easyEmojis = ["🌸", "⭐", "🎈"];

const FlipCardGame = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [difficulty, setDifficulty] = useState<"easy" | "medium">("easy");

  const initializeGame = (level: "easy" | "medium") => {
    const emojis = level === "easy" ? easyEmojis.slice(0, 2) : easyEmojis;
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledEmojis);
    setFlippedCards([]);
    setMoves(0);
    setIsComplete(false);
    setDifficulty(level);
  };

  useEffect(() => {
    initializeGame("easy");
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2) return;
    if (cards[id].isMatched || cards[id].isFlipped) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          
          if (matchedCards.every(card => card.isMatched)) {
            setIsComplete(true);
            if ('speechSynthesis' in window) {
              const utterance = new SpeechSynthesisUtterance("Wonderful! You did it!");
              utterance.rate = 0.8;
              speechSynthesis.speak(utterance);
            }
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[first].isFlipped = false;
          resetCards[second].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h3 className="text-2xl font-bold">🃏 Flip & Match</h3>
      
      {/* Difficulty Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => initializeGame("easy")}
          className={`px-4 py-2 rounded-full text-lg font-bold transition-all ${
            difficulty === "easy" ? "bg-primary text-primary-foreground" : "bg-muted"
          }`}
        >
          4 Cards
        </button>
        <button
          onClick={() => initializeGame("medium")}
          className={`px-4 py-2 rounded-full text-lg font-bold transition-all ${
            difficulty === "medium" ? "bg-primary text-primary-foreground" : "bg-muted"
          }`}
        >
          6 Cards
        </button>
      </div>

      <div className="flex items-center gap-4 text-xl">
        <span className="font-bold">Moves: {moves}</span>
        {isComplete && (
          <span className="text-success-foreground bg-success px-4 py-2 rounded-full animate-bounce-soft">
            🎉 Super!
          </span>
        )}
      </div>

      <div className={`grid gap-4 ${difficulty === "easy" ? "grid-cols-2" : "grid-cols-3"}`}>
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`
              w-24 h-24 md:w-28 md:h-28 rounded-2xl text-5xl
              flex items-center justify-center
              transition-all duration-300 ease-out
              ${card.isFlipped || card.isMatched
                ? "bg-card shadow-card rotate-0"
                : "bg-primary hover:scale-105 hover:shadow-button"
              }
              ${card.isMatched ? "opacity-60 bg-success/20" : ""}
            `}
            disabled={card.isMatched}
          >
            {card.isFlipped || card.isMatched ? card.emoji : "❓"}
          </button>
        ))}
      </div>

      <button
        onClick={() => initializeGame(difficulty)}
        className="btn-primary-large bg-secondary text-secondary-foreground"
      >
        🔄 Play Again
      </button>
    </div>
  );
};

export default FlipCardGame;
