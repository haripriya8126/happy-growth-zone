import { useState } from "react";
import { Volume2, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fullAlphabet } from "@/data/alphabetData";
import { Progress } from "@/components/ui/progress";

const PhonicsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentLetter = fullAlphabet[currentIndex];

  const speak = (text: string, rate: number = 0.7) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const speakPhonics = () => {
    const text = `${currentLetter.letter} for ${currentLetter.word}. ${currentLetter.phonicSound}`;
    speak(text, 0.6);
  };

  const nextLetter = () => {
    setCurrentIndex((prev) => (prev + 1) % fullAlphabet.length);
  };

  const prevLetter = () => {
    setCurrentIndex((prev) => (prev - 1 + fullAlphabet.length) % fullAlphabet.length);
  };

  const progress = ((currentIndex + 1) / fullAlphabet.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Letter {currentIndex + 1} of {fullAlphabet.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-3" />
      </div>

      {/* Letter Card */}
      <div className="bg-card rounded-3xl shadow-card p-8 text-center mb-6">
        {/* Large Letter Display */}
        <div className="mb-6">
          <div className="flex justify-center items-baseline gap-4 mb-4">
            <span className="text-[120px] font-extrabold text-primary leading-none">
              {currentLetter.letter}
            </span>
            <span className="text-[80px] font-bold text-muted-foreground leading-none">
              {currentLetter.lowercase}
            </span>
          </div>
          <div className="text-8xl mb-4">{currentLetter.emoji}</div>
          <h2 className="text-4xl font-bold text-foreground">{currentLetter.word}</h2>
        </div>

        {/* Phonic Sound */}
        <div className="bg-muted rounded-2xl p-4 mb-6">
          <p className="text-2xl font-bold text-primary">
            "{currentLetter.phonicSound}"
          </p>
        </div>

        {/* Listen Button */}
        <Button
          onClick={speakPhonics}
          size="lg"
          className="btn-primary-large mb-4"
        >
          <Volume2 className="w-8 h-8 mr-2" />
          Listen & Learn
        </Button>

        {/* Repeat Button */}
        <Button
          onClick={speakPhonics}
          variant="outline"
          size="lg"
          className="ml-4 rounded-full"
        >
          <RotateCcw className="w-6 h-6 mr-2" />
          Repeat
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex justify-center items-center gap-4">
        <Button
          onClick={prevLetter}
          variant="outline"
          size="lg"
          className="rounded-full p-6"
        >
          <ChevronLeft className="w-10 h-10" />
        </Button>
        
        <div className="text-center px-6">
          <span className="text-2xl font-bold text-muted-foreground">
            {currentLetter.letter}
          </span>
        </div>
        
        <Button
          onClick={nextLetter}
          variant="outline"
          size="lg"
          className="rounded-full p-6"
        >
          <ChevronRight className="w-10 h-10" />
        </Button>
      </div>

      {/* Alphabet Progress */}
      <div className="flex flex-wrap justify-center gap-2 mt-8">
        {fullAlphabet.map((letter, index) => (
          <button
            key={letter.letter}
            onClick={() => setCurrentIndex(index)}
            className={`w-10 h-10 rounded-full font-bold text-lg transition-all ${
              index === currentIndex
                ? "bg-primary text-primary-foreground scale-110"
                : index < currentIndex
                ? "bg-success/30 text-success-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {letter.letter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PhonicsSection;
