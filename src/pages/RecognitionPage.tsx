import { useState } from "react";
import { Volume2, ChevronRight, ChevronLeft, Star, CheckCircle, HelpCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface RecognitionItem {
  id: number;
  name: string;
  emoji: string;
  category: string;
}

const recognitionItems: Record<string, RecognitionItem[]> = {
  currency: [
    { id: 1, name: "Coin", emoji: "🪙", category: "currency" },
    { id: 2, name: "Money", emoji: "💵", category: "currency" },
    { id: 3, name: "Wallet", emoji: "👛", category: "currency" },
    { id: 4, name: "Bank", emoji: "🏦", category: "currency" },
    { id: 5, name: "Credit Card", emoji: "💳", category: "currency" },
  ],
  animals: [
    { id: 1, name: "Dog", emoji: "🐶", category: "animals" },
    { id: 2, name: "Cat", emoji: "🐱", category: "animals" },
    { id: 3, name: "Bird", emoji: "🐦", category: "animals" },
    { id: 4, name: "Fish", emoji: "🐟", category: "animals" },
    { id: 5, name: "Elephant", emoji: "🐘", category: "animals" },
    { id: 6, name: "Lion", emoji: "🦁", category: "animals" },
    { id: 7, name: "Rabbit", emoji: "🐰", category: "animals" },
    { id: 8, name: "Butterfly", emoji: "🦋", category: "animals" },
  ],
  objects: [
    { id: 1, name: "Chair", emoji: "🪑", category: "objects" },
    { id: 2, name: "Table", emoji: "🪵", category: "objects" },
    { id: 3, name: "Book", emoji: "📚", category: "objects" },
    { id: 4, name: "Pencil", emoji: "✏️", category: "objects" },
    { id: 5, name: "Ball", emoji: "⚽", category: "objects" },
    { id: 6, name: "Clock", emoji: "🕐", category: "objects" },
    { id: 7, name: "Phone", emoji: "📱", category: "objects" },
    { id: 8, name: "Lamp", emoji: "💡", category: "objects" },
  ],
  habits: [
    { id: 1, name: "Brush Teeth", emoji: "🪥", category: "habits" },
    { id: 2, name: "Wash Hands", emoji: "🧼", category: "habits" },
    { id: 3, name: "Share", emoji: "🤝", category: "habits" },
    { id: 4, name: "Sleep", emoji: "😴", category: "habits" },
    { id: 5, name: "Exercise", emoji: "🏃", category: "habits" },
    { id: 6, name: "Eat Healthy", emoji: "🥗", category: "habits" },
    { id: 7, name: "Say Please", emoji: "🙏", category: "habits" },
    { id: 8, name: "Be Kind", emoji: "💝", category: "habits" },
  ],
};

interface QuizQuestion {
  question: string;
  correctAnswer: RecognitionItem;
  options: RecognitionItem[];
}

const MAX_QUESTIONS = 15;

const PaintingPage = () => {
  const [activeTab, setActiveTab] = useState("learn");
  const [selectedCategory, setSelectedCategory] = useState("animals");
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [usedQuestions, setUsedQuestions] = useState<Set<string>>(new Set());

  const currentItems = recognitionItems[selectedCategory];
  const currentItem = currentItems[currentItemIndex];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.7;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const nextItem = () => {
    setCurrentItemIndex((prev) => (prev + 1) % currentItems.length);
  };

  const prevItem = () => {
    setCurrentItemIndex((prev) => (prev - 1 + currentItems.length) % currentItems.length);
  };

  const generateQuiz = () => {
    if (questionsAnswered >= MAX_QUESTIONS) return;

    const allItems = Object.values(recognitionItems).flat();
    let correctAnswer: RecognitionItem;
    let attempts = 0;

    // Find a question not yet used
    do {
      correctAnswer = allItems[Math.floor(Math.random() * allItems.length)];
      attempts++;
    } while (usedQuestions.has(correctAnswer.name) && attempts < 50);

    // Get 3 random wrong answers
    const wrongAnswers: RecognitionItem[] = [];
    while (wrongAnswers.length < 3) {
      const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
      if (randomItem.name !== correctAnswer.name && !wrongAnswers.find(w => w.name === randomItem.name)) {
        wrongAnswers.push(randomItem);
      }
    }

    const options = [...wrongAnswers, correctAnswer].sort(() => Math.random() - 0.5);

    setUsedQuestions(prev => new Set([...prev, correctAnswer.name]));
    setQuizQuestion({ question: `Where is the ${correctAnswer.name}?`, correctAnswer, options });
    setQuizAnswer(null);
  };

  const handleQuizAnswer = (item: RecognitionItem) => {
    if (quizAnswer !== null) return;
    
    setQuizAnswer(item.name);
    setQuestionsAnswered((prev) => prev + 1);

    if (item.id === quizQuestion?.correctAnswer.id) {
      setScore((prev) => prev + 1);
      speak("Great job! That's correct!");
    } else {
      speak(`Good try! The correct answer is ${quizQuestion?.correctAnswer.name}`);
    }
  };

  const categories = [
    { key: "animals", name: "Animals", emoji: "🐶" },
    { key: "currency", name: "Money", emoji: "💰" },
    { key: "objects", name: "Objects", emoji: "🪑" },
    { key: "habits", name: "Good Habits", emoji: "😊" },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-success via-primary to-calm bg-clip-text text-transparent">
              🧠 Recognition & Memory 🧠
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Learn to recognize things around you!
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-16 mb-8">
            <TabsTrigger value="learn" className="text-xl py-4">
              📚 Learn
            </TabsTrigger>
            <TabsTrigger value="quiz" className="text-xl py-4">
              ❓ Quiz
            </TabsTrigger>
          </TabsList>

          {/* Learn Tab */}
          <TabsContent value="learn">
            {/* Category Selector */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {categories.map((cat) => (
                <Button
                  key={cat.key}
                  onClick={() => {
                    setSelectedCategory(cat.key);
                    setCurrentItemIndex(0);
                  }}
                  variant={selectedCategory === cat.key ? "default" : "outline"}
                  size="lg"
                  className="text-xl px-6 py-6 rounded-2xl"
                >
                  <span className="text-3xl mr-2">{cat.emoji}</span>
                  {cat.name}
                </Button>
              ))}
            </div>

            {/* Recognition Card */}
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="text-center">
                  {/* Image/Emoji */}
                  <div 
                    className="text-[150px] leading-none mb-6 cursor-pointer hover:scale-110 transition-transform"
                    onClick={() => speak(currentItem.name)}
                  >
                    {currentItem.emoji}
                  </div>

                  {/* Name */}
                  <h2 className="text-4xl font-extrabold text-primary mb-6">
                    {currentItem.name}
                  </h2>

                  {/* Listen Button */}
                  <Button
                    onClick={() => speak(currentItem.name)}
                    size="lg"
                    className="btn-primary-large mb-8"
                  >
                    <Volume2 className="w-8 h-8 mr-2" />
                    Listen
                  </Button>

                  {/* Navigation */}
                  <div className="flex justify-center items-center gap-4">
                    <Button
                      onClick={prevItem}
                      variant="outline"
                      size="lg"
                      className="rounded-full p-4"
                    >
                      <ChevronLeft className="w-8 h-8" />
                    </Button>
                    <span className="text-xl text-muted-foreground px-4">
                      {currentItemIndex + 1} / {currentItems.length}
                    </span>
                    <Button
                      onClick={nextItem}
                      variant="outline"
                      size="lg"
                      className="rounded-full p-4"
                    >
                      <ChevronRight className="w-8 h-8" />
                    </Button>
                  </div>

                  {/* Tip */}
                  <p className="text-muted-foreground mt-6">
                    👆 Tap the picture to hear its name!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* All Items Grid */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-center mb-6">All {categories.find(c => c.key === selectedCategory)?.name}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {currentItems.map((item, index) => (
                  <Card
                    key={item.id}
                    className={`cursor-pointer hover:scale-105 transition-all ${
                      index === currentItemIndex ? 'ring-4 ring-primary' : ''
                    }`}
                    onClick={() => {
                      setCurrentItemIndex(index);
                      speak(item.name);
                    }}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="text-6xl mb-2">{item.emoji}</div>
                      <p className="font-bold">{item.name}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            {/* Score */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-4 bg-success/20 px-8 py-4 rounded-full">
                <Star className="w-8 h-8 text-joy fill-joy" />
                <span className="text-2xl font-bold">
                  Score: {score} / {questionsAnswered}
                </span>
              </div>
              <p className="mt-2 text-muted-foreground">
                Question {questionsAnswered} of {MAX_QUESTIONS}
              </p>
            </div>

            {questionsAnswered >= MAX_QUESTIONS && !quizQuestion ? (
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-8 text-center">
                  <div className="text-8xl mb-6">🎉</div>
                  <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
                  <p className="text-xl text-muted-foreground mb-4">
                    You got {score} out of {MAX_QUESTIONS} correct!
                  </p>
                  <Button 
                    onClick={() => {
                      setScore(0);
                      setQuestionsAnswered(0);
                      setUsedQuestions(new Set());
                      setQuizQuestion(null);
                    }} 
                    size="lg" 
                    className="btn-primary-large"
                  >
                    Play Again
                  </Button>
                </CardContent>
              </Card>
            ) : !quizQuestion ? (
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-8 text-center">
                  <div className="text-8xl mb-6">🎯</div>
                  <h2 className="text-3xl font-bold mb-4">Ready to Play?</h2>
                  <p className="text-xl text-muted-foreground mb-8">
                    Find the correct picture! {MAX_QUESTIONS} questions total.
                  </p>
                  <Button onClick={generateQuiz} size="lg" className="btn-primary-large">
                    <HelpCircle className="w-8 h-8 mr-2" />
                    Start Quiz!
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="max-w-3xl mx-auto">
                <CardContent className="p-8">
                  {/* Question */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-primary mb-4">
                      {quizQuestion.question}
                    </h2>
                    <Button
                      onClick={() => speak(quizQuestion.question)}
                      variant="outline"
                      size="lg"
                      className="rounded-full"
                    >
                      <Volume2 className="w-6 h-6 mr-2" />
                      Listen Again
                    </Button>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    {quizQuestion.options.map((option) => {
                      const isCorrect = option.id === quizQuestion.correctAnswer.id;
                      const isSelected = quizAnswer === option.name;
                      const showResult = quizAnswer !== null;

                      return (
                        <Card
                          key={option.id}
                          className={`cursor-pointer transition-all hover:scale-105 ${
                            showResult
                              ? isCorrect
                                ? 'ring-4 ring-success bg-success/20'
                                : isSelected
                                ? 'ring-4 ring-destructive bg-destructive/10'
                                : ''
                              : 'hover:ring-4 hover:ring-primary'
                          }`}
                          onClick={() => handleQuizAnswer(option)}
                        >
                          <CardContent className="p-6 text-center">
                            <div className="text-8xl mb-4">{option.emoji}</div>
                            {showResult && isCorrect && (
                              <CheckCircle className="w-12 h-12 text-success mx-auto" />
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Feedback */}
                  {quizAnswer && (
                    <div className="text-center">
                      {quizAnswer === quizQuestion.correctAnswer.name ? (
                        <div className="mb-6">
                          <div className="text-6xl mb-4">🎉</div>
                          <h3 className="text-2xl font-bold text-success">Correct! Great job!</h3>
                        </div>
                      ) : (
                        <div className="mb-6">
                          <div className="text-6xl mb-4">💪</div>
                          <h3 className="text-2xl font-bold text-calm">
                            Good try! It was {quizQuestion.correctAnswer.emoji} {quizQuestion.correctAnswer.name}
                          </h3>
                        </div>
                      )}
                      <Button 
                        onClick={() => questionsAnswered < MAX_QUESTIONS ? generateQuiz() : setQuizQuestion(null)} 
                        size="lg" 
                        className="btn-primary-large"
                      >
                        {questionsAnswered < MAX_QUESTIONS ? "Next Question" : "See Results"}
                        <ChevronRight className="w-6 h-6 ml-2" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default PaintingPage;
