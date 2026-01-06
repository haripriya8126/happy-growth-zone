import { useState, useEffect } from "react";

const colors = [
  { name: "Red", color: "bg-red-400", emoji: "🔴" },
  { name: "Blue", color: "bg-blue-400", emoji: "🔵" },
  { name: "Green", color: "bg-green-400", emoji: "🟢" },
  { name: "Yellow", color: "bg-yellow-400", emoji: "🟡" },
  { name: "Purple", color: "bg-purple-400", emoji: "🟣" },
  { name: "Orange", color: "bg-orange-400", emoji: "🟠" },
];

const ColorMatchGame = () => {
  const [targetColor, setTargetColor] = useState(colors[0]);
  const [options, setOptions] = useState(colors);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const shuffleColors = () => {
    const shuffled = [...colors].sort(() => Math.random() - 0.5);
    setOptions(shuffled);
    setTargetColor(shuffled[Math.floor(Math.random() * shuffled.length)]);
    setFeedback(null);
  };

  useEffect(() => {
    shuffleColors();
  }, []);

  const handleColorClick = (selectedColor: typeof colors[0]) => {
    if (selectedColor.name === targetColor.name) {
      setFeedback("correct");
      setScore(s => s + 1);
      setTimeout(shuffleColors, 1500);
    } else {
      setFeedback("try-again");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-2xl mb-4">Find the color:</p>
        <div className="flex items-center justify-center gap-4">
          <span className="text-5xl">{targetColor.emoji}</span>
          <span className="text-3xl font-bold">{targetColor.name}</span>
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
          {feedback === "correct" ? "🎉 Great job!" : "🤔 Try again!"}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {options.map((color) => (
          <button
            key={color.name}
            onClick={() => handleColorClick(color)}
            className={`
              w-24 h-24 md:w-28 md:h-28 rounded-3xl
              ${color.color}
              flex items-center justify-center
              text-4xl shadow-card
              transition-all duration-300 ease-out
              hover:scale-110 hover:shadow-button
              active:scale-100
            `}
            aria-label={color.name}
          >
            {color.emoji}
          </button>
        ))}
      </div>

      <div className="text-xl font-bold">
        ⭐ Score: {score}
      </div>
    </div>
  );
};

export default ColorMatchGame;
