import { useState, useEffect } from "react";

const shapes = [
  { name: "Circle", emoji: "⭕", description: "Round like a ball" },
  { name: "Square", emoji: "🟧", description: "Four equal sides" },
  { name: "Triangle", emoji: "🔺", description: "Three sides" },
  { name: "Star", emoji: "⭐", description: "Sparkly points" },
  { name: "Heart", emoji: "❤️", description: "Love shape" },
  { name: "Diamond", emoji: "💎", description: "Like a gem" },
];

const ShapeMatchGame = () => {
  const [targetShape, setTargetShape] = useState(shapes[0]);
  const [options, setOptions] = useState(shapes);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const shuffleShapes = () => {
    const shuffled = [...shapes].sort(() => Math.random() - 0.5);
    setOptions(shuffled);
    setTargetShape(shuffled[Math.floor(Math.random() * shuffled.length)]);
    setFeedback(null);
  };

  useEffect(() => {
    shuffleShapes();
  }, []);

  const handleShapeClick = (selectedShape: typeof shapes[0]) => {
    if (selectedShape.name === targetShape.name) {
      setFeedback("correct");
      setScore(s => s + 1);
      setTimeout(shuffleShapes, 1500);
    } else {
      setFeedback("try-again");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-2xl mb-4">Find the shape:</p>
        <div className="flex flex-col items-center gap-2">
          <span className="text-6xl animate-bounce-soft">{targetShape.emoji}</span>
          <span className="text-3xl font-bold">{targetShape.name}</span>
          <span className="text-muted-foreground">{targetShape.description}</span>
        </div>
      </div>

      {feedback && (
        <div className={`
          text-2xl font-bold py-3 px-6 rounded-full animate-pop-in
          ${feedback === "correct" 
            ? "bg-success text-success-foreground" 
            : "bg-accent text-accent-foreground"
          }
        `}>
          {feedback === "correct" ? "🌟 Perfect!" : "🤔 Try again!"}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {options.map((shape) => (
          <button
            key={shape.name}
            onClick={() => handleShapeClick(shape)}
            className="game-card"
            aria-label={shape.name}
          >
            <span className="text-5xl">{shape.emoji}</span>
            <span className="font-bold">{shape.name}</span>
          </button>
        ))}
      </div>

      <div className="text-xl font-bold">
        🏆 Score: {score}
      </div>
    </div>
  );
};

export default ShapeMatchGame;
