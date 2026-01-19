import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { RotateCcw, Check } from "lucide-react";

interface CuttingItem {
  emoji: string;
  name: string;
  halves: 2 | 4;
}

const cuttingItems: CuttingItem[] = [
  { emoji: "🍎", name: "Apple", halves: 2 },
  { emoji: "🍊", name: "Orange", halves: 4 },
  { emoji: "🍉", name: "Watermelon", halves: 2 },
  { emoji: "🍕", name: "Pizza", halves: 4 },
  { emoji: "🎂", name: "Cake", halves: 4 },
  { emoji: "🥧", name: "Pie", halves: 2 },
  { emoji: "🍪", name: "Cookie", halves: 2 },
  { emoji: "🥑", name: "Avocado", halves: 2 },
];

const FruitCuttingGame = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedHalves, setSelectedHalves] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(0);

  const currentItem = cuttingItems[currentIndex];

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  }, []);

  const handleAnswer = (halves: number) => {
    setSelectedHalves(halves);
    setShowResult(true);
    setCompleted(prev => prev + 1);

    if (halves === currentItem.halves) {
      setScore(prev => prev + 1);
      speak("Correct! Great job cutting!");
    } else {
      speak(`Good try! This ${currentItem.name} should be cut into ${currentItem.halves} pieces.`);
    }
  };

  const nextItem = () => {
    if (currentIndex < cuttingItems.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedHalves(null);
      setShowResult(false);
      speak(`Let's cut the ${cuttingItems[currentIndex + 1].name}!`);
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setSelectedHalves(null);
    setShowResult(false);
    setScore(0);
    setCompleted(0);
    speak("Let's start cutting again!");
  };

  const isComplete = completed === cuttingItems.length;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">🔪 Cut the Food!</h2>
      <p className="text-muted-foreground mb-6">
        How many pieces should we cut it into?
      </p>

      {/* Score */}
      <div className="inline-flex items-center gap-2 bg-success/20 px-4 py-2 rounded-full mb-6">
        <span>⭐</span>
        <span className="font-bold">{score} / {completed}</span>
      </div>

      {!isComplete ? (
        <>
          {/* Item Display */}
          <div className="bg-muted/50 rounded-3xl p-8 mb-6">
            <div className="text-9xl mb-4 animate-float">
              {currentItem.emoji}
            </div>
            <p className="text-2xl font-bold">{currentItem.name}</p>
          </div>

          {/* Question */}
          <p className="text-xl mb-6">
            Cut this {currentItem.name} into equal pieces!
          </p>

          {/* Options */}
          <div className="flex justify-center gap-4 mb-6">
            {[2, 4].map((halves) => {
              const isCorrect = halves === currentItem.halves;
              const isSelected = halves === selectedHalves;

              return (
                <button
                  key={halves}
                  onClick={() => !showResult && handleAnswer(halves)}
                  disabled={showResult}
                  className={`
                    flex flex-col items-center gap-2 p-6 rounded-2xl transition-all
                    ${showResult
                      ? isCorrect
                        ? "bg-success text-white ring-4 ring-success/50"
                        : isSelected
                        ? "bg-destructive/20 ring-4 ring-destructive/50"
                        : "bg-muted"
                      : "bg-card hover:bg-primary/20 shadow-md active:scale-95"
                    }
                  `}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: halves }).map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 bg-primary/30 rounded-lg"
                      />
                    ))}
                  </div>
                  <span className="text-xl font-bold">{halves} Pieces</span>
                </button>
              );
            })}
          </div>

          {/* Result */}
          {showResult && (
            <div className={`p-4 rounded-2xl mb-6 ${
              selectedHalves === currentItem.halves ? "bg-success/20" : "bg-calm/20"
            }`}>
              {selectedHalves === currentItem.halves ? (
                <p className="text-xl font-bold text-success">🎉 Perfect cut!</p>
              ) : (
                <p className="text-lg">
                  The {currentItem.name} should be {currentItem.halves} pieces!
                </p>
              )}
            </div>
          )}

          {/* Next Button */}
          {showResult && currentIndex < cuttingItems.length - 1 && (
            <Button onClick={nextItem} size="lg" className="btn-primary-large">
              Next Item
            </Button>
          )}
        </>
      ) : (
        <div className="bg-success/20 rounded-3xl p-8">
          <div className="text-8xl mb-4">🎉</div>
          <h3 className="text-3xl font-bold text-success mb-4">
            All Done!
          </h3>
          <p className="text-xl mb-6">
            You got {score} out of {cuttingItems.length} correct!
          </p>
          <Button onClick={reset} size="lg" className="btn-primary-large">
            <RotateCcw className="w-6 h-6 mr-2" />
            Play Again
          </Button>
        </div>
      )}

      {/* Progress */}
      <div className="mt-6 text-muted-foreground">
        Item {Math.min(currentIndex + 1, cuttingItems.length)} of {cuttingItems.length}
      </div>
    </div>
  );
};

export default FruitCuttingGame;
