import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

interface VisualLearningCardProps {
  title: string;
  emoji: string;
  steps: string[];
  color?: string;
}

const VisualLearningCard = ({ title, emoji, steps, color = "bg-primary/10" }: VisualLearningCardProps) => {
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.7;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const playSteps = async () => {
    setIsPlaying(true);
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      speak(`Step ${i + 1}. ${steps[i]}`);
      await new Promise(r => setTimeout(r, 2500));
    }
    speak("Well done! You learned all the steps!");
    setIsPlaying(false);
  };

  const reset = () => {
    setCurrentStep(-1);
    setIsPlaying(false);
    speechSynthesis.cancel();
  };

  return (
    <div className={`rounded-3xl p-6 ${color}`}>
      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">{emoji}</span>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>

      {/* Steps with visual progress */}
      <div className="space-y-3 mb-6">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
              i === currentStep
                ? "bg-primary/20 scale-105 shadow-soft"
                : i < currentStep
                ? "bg-success/20"
                : "bg-card/50"
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
              i <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              {i < currentStep ? "✓" : i + 1}
            </div>
            <span className={`text-lg ${i === currentStep ? "font-bold" : ""}`}>{step}</span>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4">
        <button
          onClick={playSteps}
          disabled={isPlaying}
          className={`flex items-center gap-2 px-8 py-4 rounded-2xl text-xl font-bold transition-all
            ${isPlaying ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground hover:scale-105"}`}
        >
          <Play className="w-6 h-6" />
          {isPlaying ? "Playing..." : "▶ Watch & Learn"}
        </button>
        {currentStep >= 0 && (
          <button
            onClick={reset}
            className="flex items-center gap-2 px-6 py-4 rounded-2xl text-lg font-bold bg-muted hover:bg-muted/80 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

export default VisualLearningCard;
