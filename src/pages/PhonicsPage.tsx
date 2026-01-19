import { useState, useCallback } from "react";
import { ArrowLeft, Volume2, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface PhonicsItem {
  letter: string;
  sound: string;
  words: { word: string; emoji: string }[];
  sentence: string;
}

const phonicsData: PhonicsItem[] = [
  { letter: "A", sound: "ah", words: [{ word: "Apple", emoji: "🍎" }, { word: "Ant", emoji: "🐜" }, { word: "Alligator", emoji: "🐊" }], sentence: "A is for Apple, Ant, and Alligator" },
  { letter: "B", sound: "buh", words: [{ word: "Ball", emoji: "⚽" }, { word: "Bear", emoji: "🐻" }, { word: "Banana", emoji: "🍌" }], sentence: "B is for Ball, Bear, and Banana" },
  { letter: "C", sound: "kuh", words: [{ word: "Cat", emoji: "🐱" }, { word: "Car", emoji: "🚗" }, { word: "Cake", emoji: "🎂" }], sentence: "C is for Cat, Car, and Cake" },
  { letter: "D", sound: "duh", words: [{ word: "Dog", emoji: "🐕" }, { word: "Duck", emoji: "🦆" }, { word: "Door", emoji: "🚪" }], sentence: "D is for Dog, Duck, and Door" },
  { letter: "E", sound: "eh", words: [{ word: "Elephant", emoji: "🐘" }, { word: "Egg", emoji: "🥚" }, { word: "Eye", emoji: "👁️" }], sentence: "E is for Elephant, Egg, and Eye" },
  { letter: "F", sound: "fuh", words: [{ word: "Fish", emoji: "🐟" }, { word: "Flower", emoji: "🌸" }, { word: "Fox", emoji: "🦊" }], sentence: "F is for Fish, Flower, and Fox" },
  { letter: "G", sound: "guh", words: [{ word: "Grapes", emoji: "🍇" }, { word: "Giraffe", emoji: "🦒" }, { word: "Girl", emoji: "👧" }], sentence: "G is for Grapes, Giraffe, and Girl" },
  { letter: "H", sound: "huh", words: [{ word: "House", emoji: "🏠" }, { word: "Horse", emoji: "🐴" }, { word: "Hat", emoji: "🎩" }], sentence: "H is for House, Horse, and Hat" },
  { letter: "I", sound: "ih", words: [{ word: "Ice cream", emoji: "🍦" }, { word: "Igloo", emoji: "🏠" }, { word: "Insect", emoji: "🐛" }], sentence: "I is for Ice cream, Igloo, and Insect" },
  { letter: "J", sound: "juh", words: [{ word: "Juice", emoji: "🧃" }, { word: "Jelly", emoji: "🍮" }, { word: "Jump", emoji: "🦘" }], sentence: "J is for Juice, Jelly, and Jump" },
  { letter: "K", sound: "kuh", words: [{ word: "Kite", emoji: "🪁" }, { word: "King", emoji: "🤴" }, { word: "Koala", emoji: "🐨" }], sentence: "K is for Kite, King, and Koala" },
  { letter: "L", sound: "luh", words: [{ word: "Lion", emoji: "🦁" }, { word: "Lemon", emoji: "🍋" }, { word: "Lamp", emoji: "💡" }], sentence: "L is for Lion, Lemon, and Lamp" },
  { letter: "M", sound: "muh", words: [{ word: "Moon", emoji: "🌙" }, { word: "Monkey", emoji: "🐒" }, { word: "Mango", emoji: "🥭" }], sentence: "M is for Moon, Monkey, and Mango" },
  { letter: "N", sound: "nuh", words: [{ word: "Nest", emoji: "🪹" }, { word: "Nose", emoji: "👃" }, { word: "Nut", emoji: "🥜" }], sentence: "N is for Nest, Nose, and Nut" },
  { letter: "O", sound: "oh", words: [{ word: "Orange", emoji: "🍊" }, { word: "Owl", emoji: "🦉" }, { word: "Ocean", emoji: "🌊" }], sentence: "O is for Orange, Owl, and Ocean" },
  { letter: "P", sound: "puh", words: [{ word: "Penguin", emoji: "🐧" }, { word: "Pig", emoji: "🐷" }, { word: "Pizza", emoji: "🍕" }], sentence: "P is for Penguin, Pig, and Pizza" },
  { letter: "Q", sound: "kwuh", words: [{ word: "Queen", emoji: "👸" }, { word: "Quilt", emoji: "🛏️" }, { word: "Question", emoji: "❓" }], sentence: "Q is for Queen, Quilt, and Question" },
  { letter: "R", sound: "ruh", words: [{ word: "Rabbit", emoji: "🐰" }, { word: "Rainbow", emoji: "🌈" }, { word: "Rose", emoji: "🌹" }], sentence: "R is for Rabbit, Rainbow, and Rose" },
  { letter: "S", sound: "suh", words: [{ word: "Sun", emoji: "☀️" }, { word: "Star", emoji: "⭐" }, { word: "Snake", emoji: "🐍" }], sentence: "S is for Sun, Star, and Snake" },
  { letter: "T", sound: "tuh", words: [{ word: "Tiger", emoji: "🐯" }, { word: "Tree", emoji: "🌳" }, { word: "Train", emoji: "🚂" }], sentence: "T is for Tiger, Tree, and Train" },
  { letter: "U", sound: "uh", words: [{ word: "Umbrella", emoji: "☂️" }, { word: "Unicorn", emoji: "🦄" }, { word: "Up", emoji: "⬆️" }], sentence: "U is for Umbrella, Unicorn, and Up" },
  { letter: "V", sound: "vuh", words: [{ word: "Violin", emoji: "🎻" }, { word: "Van", emoji: "🚐" }, { word: "Vegetable", emoji: "🥕" }], sentence: "V is for Violin, Van, and Vegetable" },
  { letter: "W", sound: "wuh", words: [{ word: "Water", emoji: "💧" }, { word: "Whale", emoji: "🐳" }, { word: "Window", emoji: "🪟" }], sentence: "W is for Water, Whale, and Window" },
  { letter: "X", sound: "ks", words: [{ word: "X-ray", emoji: "🩻" }, { word: "Xylophone", emoji: "🎵" }, { word: "Box", emoji: "📦" }], sentence: "X is for X-ray, Xylophone, and Box" },
  { letter: "Y", sound: "yuh", words: [{ word: "Yellow", emoji: "💛" }, { word: "Yak", emoji: "🦬" }, { word: "Yo-yo", emoji: "🪀" }], sentence: "Y is for Yellow, Yak, and Yo-yo" },
  { letter: "Z", sound: "zuh", words: [{ word: "Zebra", emoji: "🦓" }, { word: "Zoo", emoji: "🦁" }, { word: "Zero", emoji: "0️⃣" }], sentence: "Z is for Zebra, Zoo, and Zero" },
];

const PhonicsPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentPhonics = phonicsData[currentIndex];

  const speakSlowly = useCallback((text: string, rate: number = 0.6) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = 1.0;
      
      // Try to get a female voice
      const voices = speechSynthesis.getVoices();
      const femaleVoice = voices.find(v => 
        v.name.includes('Female') || 
        v.name.includes('Samantha') || 
        v.name.includes('Victoria') ||
        v.name.includes('Karen') ||
        v.name.includes('Zira')
      );
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }
      
      speechSynthesis.speak(utterance);
    }
  }, []);

  const playFullLesson = useCallback(async () => {
    if (isPlaying) {
      speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    const phonics = currentPhonics;

    // Speak letter
    speakSlowly(`The letter ${phonics.letter}`, 0.5);
    await new Promise(r => setTimeout(r, 2000));

    // Speak sound
    speakSlowly(`${phonics.letter} makes the sound ${phonics.sound}`, 0.5);
    await new Promise(r => setTimeout(r, 3000));

    // Speak each word
    for (const wordItem of phonics.words) {
      speakSlowly(`${phonics.letter} for ${wordItem.word}`, 0.5);
      await new Promise(r => setTimeout(r, 2500));
    }

    // Speak sentence
    speakSlowly(phonics.sentence, 0.5);
    await new Promise(r => setTimeout(r, 4000));

    setIsPlaying(false);
  }, [currentPhonics, isPlaying, speakSlowly]);

  const nextLetter = () => {
    speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % phonicsData.length);
  };

  const prevLetter = () => {
    speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + phonicsData.length) % phonicsData.length);
  };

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
            🔤 Phonics Learning
          </h1>

          <p className="text-center text-xl text-muted-foreground mb-8">
            Listen carefully and learn how each letter sounds! 🎧
          </p>

          {/* Main Card */}
          <Card className="mb-8 border-4 border-primary/30">
            <CardContent className="p-8">
              {/* Letter Display */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-40 h-40 bg-primary/20 rounded-full mb-4">
                  <span className="text-8xl font-extrabold text-primary">
                    {currentPhonics.letter}
                  </span>
                </div>
                <p className="text-2xl text-muted-foreground">
                  Sound: <span className="font-bold text-foreground">"{currentPhonics.sound}"</span>
                </p>
              </div>

              {/* Words Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {currentPhonics.words.map((wordItem, idx) => (
                  <button
                    key={idx}
                    onClick={() => speakSlowly(`${currentPhonics.letter} for ${wordItem.word}`, 0.5)}
                    className="game-card bg-muted/50 hover:bg-primary/20"
                  >
                    <span className="text-5xl">{wordItem.emoji}</span>
                    <span className="text-xl font-bold">{wordItem.word}</span>
                    <Volume2 className="w-5 h-5 text-muted-foreground" />
                  </button>
                ))}
              </div>

              {/* Sentence */}
              <div className="bg-success/20 rounded-2xl p-6 mb-8">
                <p className="text-xl text-center font-semibold">
                  ✨ {currentPhonics.sentence} ✨
                </p>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  onClick={prevLetter}
                  variant="outline"
                  size="lg"
                  className="text-xl px-6 py-6 rounded-2xl"
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>

                <Button
                  onClick={playFullLesson}
                  size="lg"
                  className="btn-primary-large w-48"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-8 h-8 mr-2" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play className="w-8 h-8 mr-2" />
                      Play Lesson
                    </>
                  )}
                </Button>

                <Button
                  onClick={nextLetter}
                  variant="outline"
                  size="lg"
                  className="text-xl px-6 py-6 rounded-2xl"
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>
              </div>

              {/* Progress */}
              <div className="mt-6 text-center text-muted-foreground">
                Letter {currentIndex + 1} of {phonicsData.length}
              </div>
            </CardContent>
          </Card>

          {/* Letter Grid */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-center mb-4">Choose a Letter</h3>
              <div className="grid grid-cols-7 sm:grid-cols-9 md:grid-cols-13 gap-2">
                {phonicsData.map((item, idx) => (
                  <button
                    key={item.letter}
                    onClick={() => {
                      speechSynthesis.cancel();
                      setIsPlaying(false);
                      setCurrentIndex(idx);
                    }}
                    className={`w-10 h-10 rounded-xl font-bold text-lg transition-all ${
                      idx === currentIndex
                        ? "bg-primary text-primary-foreground scale-110"
                        : "bg-muted hover:bg-primary/20"
                    }`}
                  >
                    {item.letter}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tip */}
          <div className="mt-8 text-center">
            <p className="inline-flex items-center gap-2 bg-calm/30 px-6 py-3 rounded-full text-lg">
              <span>👩‍🏫</span>
              <span>The teacher speaks slowly so you can learn easily!</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PhonicsPage;
