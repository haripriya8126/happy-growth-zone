import { useState, useEffect } from "react";

interface Card {
  id: number;
  emoji: string;
  name: string;
  isFlipped: boolean;
  isMatched: boolean;
}

type GameType = "animals" | "fruits" | "shapes";

const gameData: Record<GameType, { emoji: string; name: string }[]> = {
  animals: [
    { emoji: "🐶", name: "Dog" },
    { emoji: "🐱", name: "Cat" },
    { emoji: "🐰", name: "Rabbit" },
  ],
  fruits: [
    { emoji: "🍎", name: "Apple" },
    { emoji: "🍌", name: "Banana" },
    { emoji: "🍊", name: "Orange" },
  ],
  shapes: [
    { emoji: "⭐", name: "Star" },
    { emoji: "❤️", name: "Heart" },
    { emoji: "🔵", name: "Circle" },
  ],
};

const ImageMatchGame = () => {
  const [gameType, setGameType] = useState<GameType>("animals");
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const initializeGame = (type: GameType) => {
    const items = gameData[type];
    const shuffledCards = [...items, ...items]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        emoji: item.emoji,
        name: item.name,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setIsComplete(false);
    setGameType(type);
  };

  useEffect(() => {
    initializeGame("animals");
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
              const utterance = new SpeechSynthesisUtterance("Great job! You matched them all!");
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
      {/* Game Type Selector */}
      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={() => initializeGame("animals")}
          className={`px-4 py-2 rounded-full text-lg font-bold transition-all ${
            gameType === "animals" ? "bg-primary text-primary-foreground" : "bg-muted"
          }`}
        >
          🐶 Animals
        </button>
        <button
          onClick={() => initializeGame("fruits")}
          className={`px-4 py-2 rounded-full text-lg font-bold transition-all ${
            gameType === "fruits" ? "bg-primary text-primary-foreground" : "bg-muted"
          }`}
        >
          🍎 Fruits
        </button>
        <button
          onClick={() => initializeGame("shapes")}
          className={`px-4 py-2 rounded-full text-lg font-bold transition-all ${
            gameType === "shapes" ? "bg-primary text-primary-foreground" : "bg-muted"
          }`}
        >
          ⭐ Shapes
        </button>
      </div>

      <div className="flex items-center gap-4 text-xl">
        <span className="font-bold">Moves: {moves}</span>
        {isComplete && (
          <span className="text-success-foreground bg-success px-4 py-2 rounded-full animate-bounce-soft">
            🎉 Amazing!
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-xs">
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
              ${card.isMatched ? "opacity-60 bg-success/20" : ""}
            `}
            disabled={card.isMatched}
          >
            {card.isFlipped || card.isMatched ? card.emoji : "❓"}
          </button>
        ))}
      </div>

      <button
        onClick={() => initializeGame(gameType)}
        className="btn-primary-large bg-secondary text-secondary-foreground"
      >
        🔄 Play Again
      </button>
    </div>
  );
};

export default ImageMatchGame;
