import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { RotateCcw, Check, Palette } from "lucide-react";

interface PlaydoughShape {
  emoji: string;
  name: string;
  category: "animals" | "birds" | "vegetables" | "shapes";
  colors: string[];
}

const shapes: PlaydoughShape[] = [
  { emoji: "🐱", name: "Cat", category: "animals", colors: ["orange", "gray", "brown"] },
  { emoji: "🐕", name: "Dog", category: "animals", colors: ["brown", "golden", "white"] },
  { emoji: "🐘", name: "Elephant", category: "animals", colors: ["gray"] },
  { emoji: "🐰", name: "Rabbit", category: "animals", colors: ["white", "gray", "brown"] },
  { emoji: "🐦", name: "Bird", category: "birds", colors: ["blue", "red", "yellow"] },
  { emoji: "🦆", name: "Duck", category: "birds", colors: ["yellow", "orange"] },
  { emoji: "🦋", name: "Butterfly", category: "birds", colors: ["purple", "blue", "orange"] },
  { emoji: "🥕", name: "Carrot", category: "vegetables", colors: ["orange"] },
  { emoji: "🍎", name: "Apple", category: "vegetables", colors: ["red", "green"] },
  { emoji: "🌽", name: "Corn", category: "vegetables", colors: ["yellow"] },
  { emoji: "🔴", name: "Circle", category: "shapes", colors: ["red", "blue", "green", "yellow"] },
  { emoji: "🟦", name: "Square", category: "shapes", colors: ["blue", "red", "green", "yellow"] },
  { emoji: "⭐", name: "Star", category: "shapes", colors: ["yellow", "gold"] },
];

const playdoughColors = [
  { name: "Red", color: "bg-red-400", hex: "#f87171" },
  { name: "Orange", color: "bg-orange-400", hex: "#fb923c" },
  { name: "Yellow", color: "bg-yellow-400", hex: "#facc15" },
  { name: "Green", color: "bg-green-400", hex: "#4ade80" },
  { name: "Blue", color: "bg-blue-400", hex: "#60a5fa" },
  { name: "Purple", color: "bg-purple-400", hex: "#c084fc" },
  { name: "Pink", color: "bg-pink-400", hex: "#f472b6" },
  { name: "Brown", color: "bg-amber-700", hex: "#b45309" },
  { name: "Gray", color: "bg-gray-400", hex: "#9ca3af" },
  { name: "White", color: "bg-gray-100", hex: "#f3f4f6" },
];

const PlaydoughGame = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [filledParts, setFilledParts] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const currentShape = shapes[currentIndex];
  const partsCount = 4; // Number of parts to fill

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  }, []);

  const selectColor = (colorName: string) => {
    if (!selectedColors.includes(colorName)) {
      setSelectedColors([...selectedColors, colorName]);
    }
  };

  const fillPart = (partIndex: number) => {
    if (selectedColors.length > 0) {
      const colorToUse = selectedColors[selectedColors.length - 1];
      setFilledParts({ ...filledParts, [partIndex]: colorToUse });
    }
  };

  const checkComplete = () => {
    const allFilled = Object.keys(filledParts).length >= partsCount;
    if (allFilled) {
      setScore(prev => prev + 1);
      setShowSuccess(true);
      speak(`Wonderful! You made a beautiful ${currentShape.name}!`);
    }
  };

  const nextShape = () => {
    if (currentIndex < shapes.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedColors([]);
      setFilledParts({});
      setShowSuccess(false);
      speak(`Now let's make a ${shapes[currentIndex + 1].name}!`);
    } else {
      setIsComplete(true);
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setSelectedColors([]);
    setFilledParts({});
    setScore(0);
    setShowSuccess(false);
    setIsComplete(false);
    speak("Let's play with playdough again!");
  };

  if (isComplete) {
    return (
      <div className="text-center">
        <div className="bg-success/20 rounded-3xl p-8">
          <div className="text-8xl mb-4">🎨</div>
          <h3 className="text-3xl font-bold text-success mb-4">
            Amazing Artist!
          </h3>
          <p className="text-xl mb-6">
            You created {score} playdough sculptures!
          </p>
          <Button onClick={reset} size="lg" className="btn-primary-large">
            <RotateCcw className="w-6 h-6 mr-2" />
            Play Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">🎨 Playdough Sculpting!</h2>
      <p className="text-muted-foreground mb-4">
        Pick colors and fill the shape!
      </p>

      {/* Score */}
      <div className="inline-flex items-center gap-2 bg-success/20 px-4 py-2 rounded-full mb-6">
        <span>🏆</span>
        <span className="font-bold">Sculptures: {score}</span>
      </div>

      {/* Shape to Fill */}
      <div className="bg-muted/50 rounded-3xl p-6 mb-6 relative">
        <p className="text-lg font-semibold mb-4">
          Make a {currentShape.name}!
        </p>
        
        {/* Shape Display with Fillable Parts */}
        <div className="relative inline-block">
          <div className="text-9xl opacity-30">{currentShape.emoji}</div>
          
          {/* Fillable sections overlay */}
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-4">
            {Array.from({ length: partsCount }).map((_, i) => {
              const colorName = filledParts[i];
              const colorObj = playdoughColors.find(c => c.name.toLowerCase() === colorName?.toLowerCase());
              
              return (
                <button
                  key={i}
                  onClick={() => fillPart(i)}
                  className={`
                    rounded-xl transition-all border-2 border-dashed border-primary/30
                    ${colorObj ? colorObj.color : "bg-white/50 hover:bg-primary/20"}
                    ${selectedColors.length > 0 ? "cursor-pointer" : "cursor-not-allowed"}
                  `}
                  disabled={selectedColors.length === 0}
                  title={colorName || "Click to fill with selected color"}
                />
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Suggested colors: {currentShape.colors.join(", ")}
        </p>
      </div>

      {/* Color Palette */}
      <div className="mb-6">
        <p className="text-lg font-semibold mb-3 flex items-center justify-center gap-2">
          <Palette className="w-5 h-5" />
          Pick Your Playdough Colors
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {playdoughColors.map((color) => (
            <button
              key={color.name}
              onClick={() => selectColor(color.name.toLowerCase())}
              className={`
                w-12 h-12 rounded-full border-4 transition-all hover:scale-110
                ${color.color}
                ${selectedColors.includes(color.name.toLowerCase()) 
                  ? "ring-4 ring-primary border-white scale-110" 
                  : "border-gray-300"
                }
              `}
              title={color.name}
            />
          ))}
        </div>
        {selectedColors.length > 0 && (
          <p className="mt-2 text-sm">
            Selected: {selectedColors[selectedColors.length - 1]}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4 mb-4">
        {!showSuccess ? (
          <Button 
            onClick={checkComplete} 
            size="lg" 
            className="btn-primary-large"
            disabled={Object.keys(filledParts).length < partsCount}
          >
            <Check className="w-6 h-6 mr-2" />
            I'm Done!
          </Button>
        ) : (
          <Button onClick={nextShape} size="lg" className="btn-primary-large">
            Next Shape
          </Button>
        )}
        <Button 
          onClick={() => {
            setFilledParts({});
            setSelectedColors([]);
          }} 
          variant="outline" 
          size="lg"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Clear
        </Button>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-success/20 rounded-2xl p-4 animate-pop-in">
          <div className="text-4xl mb-2">🎉</div>
          <p className="text-xl font-bold text-success">
            Beautiful {currentShape.name}!
          </p>
        </div>
      )}

      {/* Progress */}
      <div className="mt-4 text-muted-foreground">
        Shape {currentIndex + 1} of {shapes.length}
      </div>
    </div>
  );
};

export default PlaydoughGame;
