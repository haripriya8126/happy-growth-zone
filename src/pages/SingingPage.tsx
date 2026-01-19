import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Volume2, RotateCcw, ChevronRight, ChevronLeft, Star, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

interface WordItem {
  word: string;
  emoji: string;
  image: string;
}

const words: WordItem[] = [
  { word: "Apple", emoji: "🍎", image: "🍎" },
  { word: "Ball", emoji: "⚽", image: "⚽" },
  { word: "Cat", emoji: "🐱", image: "🐱" },
  { word: "Dog", emoji: "🐶", image: "🐶" },
  { word: "Elephant", emoji: "🐘", image: "🐘" },
  { word: "Fish", emoji: "🐟", image: "🐟" },
  { word: "Hello", emoji: "👋", image: "👋" },
  { word: "Thank you", emoji: "🙏", image: "🙏" },
  { word: "Please", emoji: "😊", image: "😊" },
  { word: "Sun", emoji: "☀️", image: "☀️" },
  { word: "Moon", emoji: "🌙", image: "🌙" },
  { word: "Star", emoji: "⭐", image: "⭐" },
];

const SingingPage = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [accuracy, setAccuracy] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState<"great" | "good" | "tryAgain">("great");
  const [starsEarned, setStarsEarned] = useState(0);
  const recognitionRef = useRef<any>(null);

  const currentWord = words[currentWordIndex];

  // Speak the word
  const speakWord = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentWord.word);
      utterance.rate = 0.7;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const result = event.results[event.results.length - 1];
        const transcriptText = result[0].transcript.toLowerCase().trim();
        setTranscript(transcriptText);

        if (result.isFinal) {
          checkAccuracy(transcriptText);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };
    }
  }, [currentWord]);

  const checkAccuracy = (spokenText: string) => {
    const targetWord = currentWord.word.toLowerCase();
    const spoken = spokenText.toLowerCase();
    
    // Simple matching - check if the word is contained
    let matchScore = 0;
    if (spoken === targetWord) {
      matchScore = 100;
    } else if (spoken.includes(targetWord) || targetWord.includes(spoken)) {
      matchScore = 80;
    } else {
      // Calculate character similarity
      const targetChars = targetWord.split('');
      const spokenChars = spoken.split('');
      let matches = 0;
      targetChars.forEach((char, i) => {
        if (spokenChars[i] === char) matches++;
      });
      matchScore = Math.round((matches / targetChars.length) * 100);
    }

    setAccuracy(matchScore);
    setShowFeedback(true);

    if (matchScore >= 80) {
      setFeedbackType("great");
      setStarsEarned(prev => prev + 1);
    } else if (matchScore >= 50) {
      setFeedbackType("good");
    } else {
      setFeedbackType("tryAgain");
    }
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      setTranscript("");
      setShowFeedback(false);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const nextWord = () => {
    setCurrentWordIndex((prev) => (prev + 1) % words.length);
    setTranscript("");
    setAccuracy(0);
    setShowFeedback(false);
  };

  const prevWord = () => {
    setCurrentWordIndex((prev) => (prev - 1 + words.length) % words.length);
    setTranscript("");
    setAccuracy(0);
    setShowFeedback(false);
  };

  const tryAgain = () => {
    setTranscript("");
    setAccuracy(0);
    setShowFeedback(false);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link to="/talent" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Talent Zone
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-primary via-joy to-secondary bg-clip-text text-transparent">
              🎤 Voice Learning 🎤
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Listen to the word, then say it! You're doing great! ⭐
          </p>
          
          {/* Stars earned */}
          <div className="mt-4 inline-flex items-center gap-2 bg-joy/20 rounded-full px-6 py-2">
            <Star className="w-6 h-6 text-joy fill-joy" />
            <span className="text-xl font-bold text-joy">{starsEarned} Stars Earned!</span>
          </div>
        </div>

        {/* Word Card */}
        <Card className="mb-8 overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col items-center">
              {/* Large emoji/image */}
              <div className="text-[120px] mb-4 animate-float">
                {currentWord.image}
              </div>
              
              {/* Word */}
              <h2 className="text-5xl md:text-6xl font-extrabold text-primary mb-6">
                {currentWord.word}
              </h2>
              
              {/* Listen button */}
              <Button
                onClick={speakWord}
                size="lg"
                className="btn-primary-large mb-8"
              >
                <Volume2 className="w-8 h-8 mr-2" />
                Listen to the Word
              </Button>

              {/* Navigation */}
              <div className="flex gap-4 mb-8">
                <Button
                  onClick={prevWord}
                  variant="outline"
                  size="lg"
                  className="text-xl px-6 py-6 rounded-2xl"
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>
                <span className="flex items-center text-xl text-muted-foreground px-4">
                  {currentWordIndex + 1} / {words.length}
                </span>
                <Button
                  onClick={nextWord}
                  variant="outline"
                  size="lg"
                  className="text-xl px-6 py-6 rounded-2xl"
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Microphone Section */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-6">Now it's your turn! 🎤</h3>
              
              {/* Microphone button */}
              <Button
                onClick={isListening ? stopListening : startListening}
                size="lg"
                className={`
                  w-32 h-32 rounded-full text-4xl transition-all duration-300
                  ${isListening 
                    ? 'bg-destructive hover:bg-destructive/90 animate-pulse' 
                    : 'bg-primary hover:bg-primary/90'}
                `}
              >
                {isListening ? (
                  <MicOff className="w-16 h-16" />
                ) : (
                  <Mic className="w-16 h-16" />
                )}
              </Button>
              
              <p className="text-xl text-muted-foreground mt-4">
                {isListening ? "Listening... Speak now!" : "Tap to speak!"}
              </p>

              {/* Transcript */}
              {transcript && (
                <div className="mt-6 p-4 bg-muted rounded-2xl">
                  <p className="text-lg text-muted-foreground">You said:</p>
                  <p className="text-2xl font-bold text-foreground">{transcript}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Feedback Section */}
        {showFeedback && (
          <Card className={`mb-8 border-4 ${
            feedbackType === "great" ? "border-success bg-success/10" :
            feedbackType === "good" ? "border-joy bg-joy/10" :
            "border-calm bg-calm/10"
          }`}>
            <CardContent className="p-8 text-center">
              {feedbackType === "great" && (
                <>
                  <div className="text-8xl mb-4">🎉</div>
                  <h3 className="text-3xl font-extrabold text-success mb-2">Amazing Job!</h3>
                  <p className="text-xl text-muted-foreground mb-4">You said it perfectly!</p>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3].map((i) => (
                      <Star key={i} className="w-12 h-12 text-joy fill-joy animate-bounce" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                </>
              )}
              {feedbackType === "good" && (
                <>
                  <div className="text-8xl mb-4">😊</div>
                  <h3 className="text-3xl font-extrabold text-joy mb-2">Good Try!</h3>
                  <p className="text-xl text-muted-foreground mb-4">You're getting better!</p>
                  <div className="flex justify-center gap-2">
                    {[1, 2].map((i) => (
                      <Star key={i} className="w-12 h-12 text-joy fill-joy" />
                    ))}
                  </div>
                </>
              )}
              {feedbackType === "tryAgain" && (
                <>
                  <div className="text-8xl mb-4">💪</div>
                  <h3 className="text-3xl font-extrabold text-calm mb-2">Let's Try Again!</h3>
                  <p className="text-xl text-muted-foreground mb-4">You can do it! Listen and try once more!</p>
                </>
              )}

              {/* Accuracy meter */}
              <div className="mt-6 max-w-md mx-auto">
                <p className="text-lg text-muted-foreground mb-2">Your pronunciation:</p>
                <Progress value={accuracy} className="h-6 rounded-full" />
                <p className="text-2xl font-bold mt-2">{accuracy}%</p>
              </div>

              {/* Action buttons */}
              <div className="flex justify-center gap-4 mt-6">
                <Button onClick={tryAgain} size="lg" variant="outline" className="text-xl px-8 py-6 rounded-2xl">
                  <RotateCcw className="w-6 h-6 mr-2" />
                  Try Again
                </Button>
                <Button onClick={nextWord} size="lg" className="btn-primary-large">
                  Next Word
                  <ChevronRight className="w-6 h-6 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Browser support notice */}
        {!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window) && (
          <Card className="border-joy bg-joy/10">
            <CardContent className="p-6 text-center">
              <p className="text-lg text-muted-foreground">
                🎤 Voice recognition works best in Chrome or Edge browser!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default SingingPage;
