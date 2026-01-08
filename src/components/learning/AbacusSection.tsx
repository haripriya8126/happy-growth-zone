import { useState } from "react";
import { Volume2, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AbacusLesson {
  id: number;
  title: string;
  emoji: string;
  type: "counting" | "addition";
  value1: number;
  value2?: number;
  explanation: string;
}

const lessons: AbacusLesson[] = [
  { id: 1, title: "Counting 1", emoji: "1️⃣", type: "counting", value1: 1, explanation: "Let's count to one! Show one finger." },
  { id: 2, title: "Counting 2", emoji: "2️⃣", type: "counting", value1: 2, explanation: "Let's count to two! One, two!" },
  { id: 3, title: "Counting 3", emoji: "3️⃣", type: "counting", value1: 3, explanation: "Let's count to three! One, two, three!" },
  { id: 4, title: "Counting 4", emoji: "4️⃣", type: "counting", value1: 4, explanation: "Let's count to four! One, two, three, four!" },
  { id: 5, title: "Counting 5", emoji: "5️⃣", type: "counting", value1: 5, explanation: "Let's count to five! Use all fingers on one hand!" },
  { id: 6, title: "Counting 6-10", emoji: "🔢", type: "counting", value1: 10, explanation: "Let's count to ten! Use both hands!" },
  { id: 7, title: "Add 1+1", emoji: "➕", type: "addition", value1: 1, value2: 1, explanation: "One plus one equals two. Show one finger, then add one more!" },
  { id: 8, title: "Add 2+1", emoji: "➕", type: "addition", value1: 2, value2: 1, explanation: "Two plus one equals three. Show two fingers, then add one more!" },
  { id: 9, title: "Add 2+2", emoji: "➕", type: "addition", value1: 2, value2: 2, explanation: "Two plus two equals four. Show two fingers on each hand!" },
  { id: 10, title: "Add 3+2", emoji: "➕", type: "addition", value1: 3, value2: 2, explanation: "Three plus two equals five. Show three fingers, then add two more!" },
];

const AbacusSection = () => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [animatedCount, setAnimatedCount] = useState(0);

  const currentLesson = lessons[currentLessonIndex];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.6;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const startAnimation = () => {
    setIsAnimating(true);
    setShowResult(false);
    setAnimatedCount(0);
    speak(currentLesson.explanation);

    const total = currentLesson.type === "counting" 
      ? currentLesson.value1 
      : (currentLesson.value1 + (currentLesson.value2 || 0));

    let count = 0;
    const interval = setInterval(() => {
      count++;
      setAnimatedCount(count);
      
      if (count >= total) {
        clearInterval(interval);
        setTimeout(() => {
          setShowResult(true);
          setIsAnimating(false);
        }, 500);
      }
    }, 800);
  };

  const nextLesson = () => {
    setCurrentLessonIndex((prev) => (prev + 1) % lessons.length);
    setShowResult(false);
    setAnimatedCount(0);
  };

  const prevLesson = () => {
    setCurrentLessonIndex((prev) => (prev - 1 + lessons.length) % lessons.length);
    setShowResult(false);
    setAnimatedCount(0);
  };

  const renderLines = (count: number) => {
    return (
      <div className="flex justify-center gap-3 flex-wrap">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`w-4 h-16 bg-primary rounded-full transition-all duration-300 ${
              i < animatedCount ? "opacity-100 scale-100" : "opacity-20 scale-75"
            }`}
          />
        ))}
      </div>
    );
  };

  const renderFingers = (count: number) => {
    const hands = [];
    const leftHand = Math.min(count, 5);
    const rightHand = Math.max(0, count - 5);

    return (
      <div className="flex justify-center gap-8">
        {/* Left Hand */}
        <div className="text-center">
          <div className="flex gap-1 justify-center mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={`left-${i}`}
                className={`text-4xl transition-all duration-300 ${
                  i < Math.min(leftHand, animatedCount) ? "opacity-100 scale-100" : "opacity-20 scale-75"
                }`}
              >
                ☝️
              </div>
            ))}
          </div>
          <span className="text-lg text-muted-foreground">Left Hand</span>
        </div>

        {count > 5 && (
          <div className="text-center">
            <div className="flex gap-1 justify-center mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={`right-${i}`}
                  className={`text-4xl transition-all duration-300 ${
                    i < Math.min(rightHand, Math.max(0, animatedCount - 5)) ? "opacity-100 scale-100" : "opacity-20 scale-75"
                  }`}
                >
                  ☝️
                </div>
              ))}
            </div>
            <span className="text-lg text-muted-foreground">Right Hand</span>
          </div>
        )}
      </div>
    );
  };

  const total = currentLesson.type === "counting" 
    ? currentLesson.value1 
    : (currentLesson.value1 + (currentLesson.value2 || 0));

  return (
    <div className="max-w-2xl mx-auto">
      {/* Animated Teacher */}
      <div className="text-center mb-6">
        <div className="text-8xl mb-4 animate-float">👩‍🏫</div>
        <h3 className="text-2xl font-bold text-foreground">Let's Learn Math!</h3>
      </div>

      {/* Lesson Card */}
      <div className="bg-card rounded-3xl shadow-card p-8 text-center mb-6">
        {/* Lesson Title */}
        <div className="mb-6">
          <span className="text-6xl mb-4 block">{currentLesson.emoji}</span>
          <h2 className="text-3xl font-bold text-primary">{currentLesson.title}</h2>
        </div>

        {/* Visual Display */}
        {currentLesson.type === "addition" && (
          <div className="text-5xl font-bold mb-6 flex items-center justify-center gap-4">
            <span className="text-primary">{currentLesson.value1}</span>
            <span className="text-joy">+</span>
            <span className="text-primary">{currentLesson.value2}</span>
            {showResult && (
              <>
                <span className="text-muted-foreground">=</span>
                <span className="text-success animate-bounce">{total}</span>
              </>
            )}
          </div>
        )}

        {/* Lines Visualization */}
        <div className="mb-6 p-4 bg-muted rounded-2xl">
          <p className="text-lg font-bold mb-4 text-muted-foreground">Drawing Lines:</p>
          {renderLines(total)}
        </div>

        {/* Finger Counting */}
        <div className="mb-6 p-4 bg-muted rounded-2xl">
          <p className="text-lg font-bold mb-4 text-muted-foreground">Finger Counting:</p>
          {renderFingers(total)}
        </div>

        {/* Count Display */}
        <div className="text-4xl font-bold text-primary mb-6">
          Count: {animatedCount}
        </div>

        {/* Explanation */}
        <div className="bg-success/20 rounded-2xl p-4 mb-6">
          <p className="text-xl text-foreground">{currentLesson.explanation}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            onClick={startAnimation}
            disabled={isAnimating}
            size="lg"
            className="btn-primary-large"
          >
            <Play className="w-8 h-8 mr-2" />
            {isAnimating ? "Learning..." : "Start Learning"}
          </Button>
          <Button
            onClick={() => speak(currentLesson.explanation)}
            variant="outline"
            size="lg"
            className="rounded-2xl"
          >
            <Volume2 className="w-6 h-6 mr-2" />
            Listen
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center items-center gap-4">
        <Button
          onClick={prevLesson}
          variant="outline"
          size="lg"
          className="rounded-full p-6"
        >
          <ChevronLeft className="w-10 h-10" />
        </Button>
        
        <span className="text-xl font-bold text-muted-foreground">
          {currentLessonIndex + 1} / {lessons.length}
        </span>
        
        <Button
          onClick={nextLesson}
          variant="outline"
          size="lg"
          className="rounded-full p-6"
        >
          <ChevronRight className="w-10 h-10" />
        </Button>
      </div>
    </div>
  );
};

export default AbacusSection;
