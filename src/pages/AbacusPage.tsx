import { useState, useCallback, useEffect } from "react";
import { ArrowLeft, Volume2, ChevronRight, RotateCcw, Check } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type LessonType = "counting" | "addition";

interface CountingLesson {
  type: "counting";
  count: number;
  emoji: string;
  name: string;
}

interface AdditionLesson {
  type: "addition";
  first: number;
  second: number;
  emoji: string;
  name: string;
}

type Lesson = CountingLesson | AdditionLesson;

const generateLessons = (): Lesson[] => {
  const items = [
    { emoji: "🍎", name: "apples" },
    { emoji: "🌟", name: "stars" },
    { emoji: "🎈", name: "balloons" },
    { emoji: "🐱", name: "cats" },
    { emoji: "🌸", name: "flowers" },
    { emoji: "🐦", name: "birds" },
    { emoji: "🍌", name: "bananas" },
    { emoji: "🦋", name: "butterflies" },
  ];

  const lessons: Lesson[] = [];

  // Counting lessons (1-10)
  for (let i = 1; i <= 10; i++) {
    const item = items[Math.floor(Math.random() * items.length)];
    lessons.push({
      type: "counting",
      count: i,
      emoji: item.emoji,
      name: item.name,
    });
  }

  // Addition lessons
  for (let i = 0; i < 10; i++) {
    const first = Math.floor(Math.random() * 5) + 1;
    const second = Math.floor(Math.random() * 5) + 1;
    const item = items[Math.floor(Math.random() * items.length)];
    lessons.push({
      type: "addition",
      first,
      second,
      emoji: item.emoji,
      name: item.name,
    });
  }

  return lessons;
};

const AbacusPage = () => {
  const [lessonType, setLessonType] = useState<LessonType>("counting");
  const [lessons, setLessons] = useState<Lesson[]>(generateLessons);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [teacherMessage, setTeacherMessage] = useState("Hello! I'm your math teacher. Let's learn together! 🎉");

  const currentLessons = lessons.filter(l => l.type === lessonType);
  const currentLesson = currentLessons[currentIndex % currentLessons.length];

  const speakSlowly = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.6;
      utterance.pitch = 1.0;
      
      const voices = speechSynthesis.getVoices();
      const femaleVoice = voices.find(v => 
        v.name.includes('Female') || 
        v.name.includes('Samantha') || 
        v.name.includes('Victoria')
      );
      if (femaleVoice) utterance.voice = femaleVoice;
      
      speechSynthesis.speak(utterance);
    }
  }, []);

  useEffect(() => {
    if (currentLesson) {
      if (currentLesson.type === "counting") {
        const msg = `Count the ${currentLesson.name}. How many ${currentLesson.name} do you see?`;
        setTeacherMessage(msg);
        speakSlowly(msg);
      } else {
        const msg = `Look at the ${currentLesson.name}. We have ${currentLesson.first} ${currentLesson.name}. Now let's add ${currentLesson.second} more. How many ${currentLesson.name} do we have now?`;
        setTeacherMessage(msg);
        speakSlowly(msg);
      }
    }
  }, [currentLesson, currentIndex, lessonType, speakSlowly]);

  const getCorrectAnswer = () => {
    if (currentLesson.type === "counting") {
      return currentLesson.count;
    } else {
      return currentLesson.first + currentLesson.second;
    }
  };

  const handleAnswer = (answer: number) => {
    setUserAnswer(answer);
    setShowResult(true);

    const correct = answer === getCorrectAnswer();
    if (correct) {
      setScore(prev => prev + 1);
      const msg = "Excellent! That's correct! You're doing great!";
      setTeacherMessage(msg);
      speakSlowly(msg);
    } else {
      const msg = `Good try! The correct answer is ${getCorrectAnswer()}. Let's try another one!`;
      setTeacherMessage(msg);
      speakSlowly(msg);
    }
  };

  const nextLesson = () => {
    setUserAnswer(null);
    setShowResult(false);
    setCurrentIndex(prev => prev + 1);
  };

  const resetLessons = () => {
    setLessons(generateLessons());
    setCurrentIndex(0);
    setUserAnswer(null);
    setShowResult(false);
    setScore(0);
    const msg = "Let's start fresh! Ready to learn more?";
    setTeacherMessage(msg);
    speakSlowly(msg);
  };

  const renderItems = () => {
    if (currentLesson.type === "counting") {
      return (
        <div className="flex flex-wrap justify-center gap-3 p-6 bg-muted/50 rounded-2xl">
          {Array.from({ length: currentLesson.count }).map((_, i) => (
            <span key={i} className="text-5xl animate-pop-in" style={{ animationDelay: `${i * 100}ms` }}>
              {currentLesson.emoji}
            </span>
          ))}
        </div>
      );
    } else {
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-center gap-3 p-4 bg-primary/20 rounded-2xl">
            <p className="w-full text-center font-bold mb-2">First, we have:</p>
            {Array.from({ length: currentLesson.first }).map((_, i) => (
              <span key={i} className="text-5xl">
                {currentLesson.emoji}
              </span>
            ))}
          </div>
          <div className="text-center text-3xl font-bold text-primary">+ Plus +</div>
          <div className="flex flex-wrap justify-center gap-3 p-4 bg-success/20 rounded-2xl">
            <p className="w-full text-center font-bold mb-2">Then we add:</p>
            {Array.from({ length: currentLesson.second }).map((_, i) => (
              <span key={i} className="text-5xl animate-bounce" style={{ animationDelay: `${i * 100}ms` }}>
                {currentLesson.emoji}
              </span>
            ))}
          </div>
        </div>
      );
    }
  };

  const maxAnswer = currentLesson.type === "counting" ? 10 : 10;
  const answerOptions = Array.from({ length: maxAnswer }, (_, i) => i + 1);

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-4xl">
          {/* Back Button */}
          <Link to="/learn" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
            <ArrowLeft className="w-5 h-5" />
            Back to Learning Zone
          </Link>

          <h1 className="section-title flex items-center justify-center gap-3">
            🧮 Abacus Learning
          </h1>

          {/* Score */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-success/20 px-6 py-3 rounded-full">
              <span className="text-2xl">⭐</span>
              <span className="text-xl font-bold">Score: {score}</span>
            </div>
          </div>

          {/* Lesson Type Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            <Button
              onClick={() => {
                setLessonType("counting");
                setCurrentIndex(0);
                setUserAnswer(null);
                setShowResult(false);
              }}
              variant={lessonType === "counting" ? "default" : "outline"}
              size="lg"
              className="text-xl px-8 py-6 rounded-2xl"
            >
              🔢 Counting
            </Button>
            <Button
              onClick={() => {
                setLessonType("addition");
                setCurrentIndex(0);
                setUserAnswer(null);
                setShowResult(false);
              }}
              variant={lessonType === "addition" ? "default" : "outline"}
              size="lg"
              className="text-xl px-8 py-6 rounded-2xl"
            >
              ➕ Addition
            </Button>
          </div>

          {/* Teacher Section */}
          <Card className="mb-6 border-4 border-calm/30 bg-calm/10">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-6xl">👩‍🏫</div>
                <div className="flex-1">
                  <p className="text-lg font-medium">{teacherMessage}</p>
                  <Button
                    onClick={() => speakSlowly(teacherMessage)}
                    variant="ghost"
                    size="sm"
                    className="mt-2"
                  >
                    <Volume2 className="w-5 h-5 mr-2" />
                    Listen Again
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Card */}
          <Card className="mb-8">
            <CardContent className="p-8">
              {/* Items Display */}
              <div className="mb-8">
                {renderItems()}
              </div>

              {/* Question */}
              <div className="text-center mb-6">
                <p className="text-2xl font-bold">
                  {currentLesson.type === "counting" 
                    ? `How many ${currentLesson.name}?`
                    : `${currentLesson.first} + ${currentLesson.second} = ?`}
                </p>
              </div>

              {/* Answer Options */}
              <div className="grid grid-cols-5 gap-3 max-w-md mx-auto mb-8">
                {answerOptions.map((num) => {
                  const isCorrect = num === getCorrectAnswer();
                  const isSelected = num === userAnswer;
                  
                  return (
                    <button
                      key={num}
                      onClick={() => !showResult && handleAnswer(num)}
                      disabled={showResult}
                      className={`w-14 h-14 rounded-2xl text-2xl font-bold transition-all ${
                        showResult
                          ? isCorrect
                            ? "bg-success text-white ring-4 ring-success/50"
                            : isSelected
                            ? "bg-destructive text-white"
                            : "bg-muted"
                          : "bg-muted hover:bg-primary/20 active:scale-95"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              {/* Result */}
              {showResult && (
                <div className={`text-center p-6 rounded-2xl mb-6 ${
                  userAnswer === getCorrectAnswer() ? "bg-success/20" : "bg-calm/20"
                }`}>
                  {userAnswer === getCorrectAnswer() ? (
                    <div>
                      <div className="text-6xl mb-2">🎉</div>
                      <p className="text-2xl font-bold text-success">Correct!</p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-6xl mb-2">💪</div>
                      <p className="text-2xl font-bold">The answer is {getCorrectAnswer()}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Controls */}
              <div className="flex justify-center gap-4">
                {showResult && (
                  <Button
                    onClick={nextLesson}
                    size="lg"
                    className="btn-primary-large"
                  >
                    Next <ChevronRight className="w-6 h-6 ml-2" />
                  </Button>
                )}
                <Button
                  onClick={resetLessons}
                  variant="outline"
                  size="lg"
                  className="text-xl px-6 py-6 rounded-2xl"
                >
                  <RotateCcw className="w-6 h-6 mr-2" />
                  Start Over
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tip */}
          <div className="text-center">
            <p className="inline-flex items-center gap-2 bg-primary/20 px-6 py-3 rounded-full text-lg">
              <span>👩‍🏫</span>
              <span>Count each item carefully and tap the right number!</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AbacusPage;
