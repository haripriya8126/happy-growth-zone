import { useState, useEffect } from "react";

const emojis = ["🌸", "🦋", "🌈", "⭐", "🎈", "🐱"];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const initializeGame = () => {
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
  };

  useEffect(() => {
    initializeGame();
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
        // Match found!
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          
          // Check if game is complete
          if (matchedCards.every(card => card.isMatched)) {
            setIsComplete(true);
          }
        }, 500);
      } else {
        // No match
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
      <div className="flex items-center gap-4 text-xl">
        <span className="font-bold">Moves: {moves}</span>
        {isComplete && (
          <span className="text-success-foreground bg-success px-4 py-2 rounded-full animate-bounce-soft">
            🎉 Great job!
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-4 max-w-md">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`
              w-20 h-20 md:w-24 md:h-24 rounded-2xl text-4xl
              flex items-center justify-center
              transition-all duration-300 ease-out
              ${card.isFlipped || card.isMatched
                ? "bg-card shadow-card"
                : "bg-primary hover:scale-105 hover:shadow-button"
              }
              ${card.isMatched ? "opacity-60" : ""}
            `}
            aria-label={card.isFlipped ? card.emoji : "Hidden card"}
            disabled={card.isMatched}
          >
            {card.isFlipped || card.isMatched ? card.emoji : "❓"}
          </button>
        ))}
      </div>

      <button
        onClick={initializeGame}
        className="btn-primary-large bg-secondary text-secondary-foreground"
      >
        🔄 Play Again
      </button>
    </div>
  );
};

export default MemoryGame;
