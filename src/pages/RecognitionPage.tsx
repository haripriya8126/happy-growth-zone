import { useState, useEffect } from "react";
import { Volume2, ChevronRight, ChevronLeft, Star, CheckCircle, HelpCircle, RotateCcw, Home, ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import AnimatedGallery from "@/components/gallery/AnimatedGallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { quizItems, MAX_QUIZ_QUESTIONS, getRandomQuizQuestion, QuizItem } from "@/data/quizData";

const RecognitionPage = () => {
  const [activeTab, setActiveTab] = useState("gallery");
  const [selectedCategory, setSelectedCategory] = useState("animals");
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [quizQuestion, setQuizQuestion] = useState<ReturnType<typeof getRandomQuizQuestion>>(null);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [usedQuestionIds, setUsedQuestionIds] = useState<string[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);

  const categoryItems = quizItems.filter(item => item.category === selectedCategory);
  const currentItem = categoryItems[currentItemIndex];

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
    setCurrentItemIndex((prev) => (prev + 1) % categoryItems.length);
  };

  const prevItem = () => {
    setCurrentItemIndex((prev) => (prev - 1 + categoryItems.length) % categoryItems.length);
  };

  const startQuiz = () => {
    setScore(0);
    setQuestionsAnswered(0);
    setUsedQuestionIds([]);
    setQuizComplete(false);
    generateNextQuestion([]);
  };

  const generateNextQuestion = (excludeIds: string[]) => {
    if (excludeIds.length >= MAX_QUIZ_QUESTIONS) {
      setQuizComplete(true);
      return;
    }
    
    const question = getRandomQuizQuestion(excludeIds);
    setQuizQuestion(question);
    setQuizAnswer(null);
    
    if (question) {
      setTimeout(() => speak(question.question), 500);
    }
  };

  const handleQuizAnswer = (item: QuizItem) => {
    if (quizAnswer !== null || !quizQuestion) return;
    
    setQuizAnswer(item.id);
    setQuestionsAnswered((prev) => prev + 1);
    
    const newUsedIds = [...usedQuestionIds, quizQuestion.correctAnswer.id];
    setUsedQuestionIds(newUsedIds);

    if (item.id === quizQuestion.correctAnswer.id) {
      setScore((prev) => prev + 1);
      speak("Great job! That's correct!");
    } else {
      speak(`Good try! The answer is ${quizQuestion.correctAnswer.name}. Let's try another one!`);
    }
  };

  const nextQuestion = () => {
    if (questionsAnswered >= MAX_QUIZ_QUESTIONS) {
      setQuizComplete(true);
    } else {
      generateNextQuestion(usedQuestionIds);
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
      <div className="container mx-auto px-4 py-8 max-w-5xl pb-24">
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
          <TabsList className="grid w-full grid-cols-3 h-16 mb-8">
            <TabsTrigger value="gallery" className="text-lg py-4">
              📸 Gallery
            </TabsTrigger>
            <TabsTrigger value="learn" className="text-lg py-4">
              📚 Learn
            </TabsTrigger>
            <TabsTrigger value="quiz" className="text-lg py-4">
              ❓ Quiz
            </TabsTrigger>
          </TabsList>

          {/* Gallery Tab */}
          <TabsContent value="gallery">
            <AnimatedGallery />
          </TabsContent>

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
                    onClick={() => speak(currentItem?.name || "")}
                  >
                    {currentItem?.emoji}
                  </div>

                  {/* Name */}
                  <h2 className="text-4xl font-extrabold text-primary mb-6">
                    {currentItem?.name}
                  </h2>

                  {/* Listen Button */}
                  <Button
                    onClick={() => speak(currentItem?.name || "")}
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
                      {currentItemIndex + 1} / {categoryItems.length}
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
                {categoryItems.map((item, index) => (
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
                <span className="text-lg text-muted-foreground">
                  (Max: {MAX_QUIZ_QUESTIONS} questions)
                </span>
              </div>
            </div>

            {quizComplete ? (
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-8 text-center">
                  <div className="text-8xl mb-6">🎉</div>
                  <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
                  <p className="text-2xl text-muted-foreground mb-4">
                    You got {score} out of {questionsAnswered} correct!
                  </p>
                  <div className="flex justify-center gap-4 mb-6">
                    {Array.from({ length: Math.min(score, 5) }).map((_, i) => (
                      <Star key={i} className="w-12 h-12 text-joy fill-joy animate-bounce" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                  <Button onClick={startQuiz} size="lg" className="btn-primary-large">
                    <RotateCcw className="w-6 h-6 mr-2" />
                    Play Again!
                  </Button>
                </CardContent>
              </Card>
            ) : !quizQuestion ? (
              <Card className="max-w-2xl mx-auto">
                <CardContent className="p-8 text-center">
                  <div className="text-8xl mb-6">🎯</div>
                  <h2 className="text-3xl font-bold mb-4">Ready to Play?</h2>
                  <p className="text-xl text-muted-foreground mb-4">
                    Find the correct picture when asked!
                  </p>
                  <p className="text-lg text-muted-foreground mb-8">
                    • {MAX_QUIZ_QUESTIONS} random questions each time<br />
                    • Very easy - just find the picture!<br />
                    • No wrong answers - just keep trying! 💪
                  </p>
                  <Button onClick={startQuiz} size="lg" className="btn-primary-large">
                    <HelpCircle className="w-8 h-8 mr-2" />
                    Start Quiz!
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="max-w-3xl mx-auto">
                <CardContent className="p-8">
                  {/* Question Counter */}
                  <div className="text-center mb-4">
                    <span className="bg-muted px-4 py-2 rounded-full text-lg">
                      Question {questionsAnswered + 1} of {MAX_QUIZ_QUESTIONS}
                    </span>
                  </div>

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
                      const isSelected = quizAnswer === option.id;
                      const showResult = quizAnswer !== null;

                      return (
                        <Card
                          key={option.id}
                          className={`cursor-pointer transition-all hover:scale-105 ${
                            showResult
                              ? isCorrect
                                ? 'ring-4 ring-success bg-success/20'
                                : isSelected
                                ? 'ring-4 ring-calm bg-calm/10'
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
                      {quizAnswer === quizQuestion.correctAnswer.id ? (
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
                      <Button onClick={nextQuestion} size="lg" className="btn-primary-large">
                        {questionsAnswered >= MAX_QUIZ_QUESTIONS ? "See Results" : "Next Question"}
                        <ChevronRight className="w-6 h-6 ml-2" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Fixed Navigation */}
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-3 bg-card/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-border">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-6 py-3 text-lg font-bold"
          >
            <Link to="/">
              <Home className="w-5 h-5 mr-2" />
              Home
            </Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default RecognitionPage;
