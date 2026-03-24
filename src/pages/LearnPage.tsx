import { useState } from "react";
import { BookOpen, Type, Hash, Palette, Sparkles, Volume2, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import AlphabetCard from "@/components/learning/AlphabetCard";
import NumberCard from "@/components/learning/NumberCard";
import VisualLearningCard from "@/components/learning/VisualLearningCard";

const alphabets = [
  { letter: "A", word: "Apple", emoji: "🍎" },
  { letter: "B", word: "Ball", emoji: "⚽" },
  { letter: "C", word: "Cat", emoji: "🐱" },
  { letter: "D", word: "Dog", emoji: "🐕" },
  { letter: "E", word: "Elephant", emoji: "🐘" },
  { letter: "F", word: "Fish", emoji: "🐟" },
  { letter: "G", word: "Grapes", emoji: "🍇" },
  { letter: "H", word: "House", emoji: "🏠" },
  { letter: "I", word: "Ice cream", emoji: "🍦" },
  { letter: "J", word: "Juice", emoji: "🧃" },
  { letter: "K", word: "Kite", emoji: "🪁" },
  { letter: "L", word: "Lion", emoji: "🦁" },
  { letter: "M", word: "Moon", emoji: "🌙" },
  { letter: "N", word: "Nest", emoji: "🪹" },
  { letter: "O", word: "Orange", emoji: "🍊" },
  { letter: "P", word: "Penguin", emoji: "🐧" },
  { letter: "Q", word: "Queen", emoji: "👸" },
  { letter: "R", word: "Rabbit", emoji: "🐰" },
  { letter: "S", word: "Sun", emoji: "☀️" },
  { letter: "T", word: "Tiger", emoji: "🐯" },
  { letter: "U", word: "Umbrella", emoji: "☂️" },
  { letter: "V", word: "Violin", emoji: "🎻" },
  { letter: "W", word: "Whale", emoji: "🐳" },
  { letter: "X", word: "Xylophone", emoji: "🎵" },
  { letter: "Y", word: "Yellow", emoji: "💛" },
  { letter: "Z", word: "Zebra", emoji: "🦓" },
];

const numbers = [
  { number: 1, emoji: "⭐" },
  { number: 2, emoji: "🌸" },
  { number: 3, emoji: "🎈" },
  { number: 4, emoji: "🦋" },
  { number: 5, emoji: "🍎" },
  { number: 6, emoji: "🐱" },
  { number: 7, emoji: "🌈" },
  { number: 8, emoji: "🎵" },
  { number: 9, emoji: "💎" },
  { number: 10, emoji: "❤️" },
];

const colors = [
  { name: "Red", color: "bg-red-400", emoji: "🔴", example: "Apple, Strawberry" },
  { name: "Blue", color: "bg-blue-400", emoji: "🔵", example: "Sky, Ocean" },
  { name: "Green", color: "bg-green-400", emoji: "🟢", example: "Grass, Frog" },
  { name: "Yellow", color: "bg-yellow-400", emoji: "🟡", example: "Sun, Banana" },
  { name: "Purple", color: "bg-purple-400", emoji: "🟣", example: "Grapes, Flower" },
  { name: "Orange", color: "bg-orange-400", emoji: "🟠", example: "Orange, Pumpkin" },
];

const dailySkills = [
  { 
    title: "Brushing Teeth", emoji: "🪥",
    steps: ["Get your toothbrush", "Put toothpaste on it", "Brush gently up and down", "Rinse your mouth with water"]
  },
  { 
    title: "Washing Hands", emoji: "🧼",
    steps: ["Turn on the water", "Put soap on your hands", "Rub hands together for 20 seconds", "Rinse and dry with a towel"]
  },
  { 
    title: "Getting Dressed", emoji: "👕",
    steps: ["Pick your clothes for today", "Put on your shirt", "Put on your pants", "Put on your shoes"]
  },
  { 
    title: "Eating Meals", emoji: "🍽️",
    steps: ["Sit at the table", "Use your spoon or fork", "Chew your food slowly", "Say thank you when done"]
  },
];

type TabType = "letters" | "numbers" | "colors" | "skills" | "phonics" | "abacus";

const LearnPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>("letters");

  const tabs = [
    { id: "letters" as const, label: "Letters", icon: Type, emoji: "🔤" },
    { id: "numbers" as const, label: "Numbers", icon: Hash, emoji: "🔢" },
    { id: "colors" as const, label: "Colors", icon: Palette, emoji: "🎨" },
    { id: "skills" as const, label: "Daily Skills", icon: Sparkles, emoji: "✨" },
    { id: "phonics" as const, label: "Phonics", icon: Volume2, emoji: "🗣️" },
    { id: "abacus" as const, label: "Abacus", icon: Calculator, emoji: "🧮" },
  ];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-6xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <BookOpen className="w-10 h-10 text-primary" />
            Learning Zone 📚
          </h1>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-6 py-4 rounded-2xl text-lg font-bold
                  transition-all duration-300
                  ${activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card shadow-md hover:shadow-lg hover:scale-102"
                  }
                `}
              >
                <span className="text-2xl">{tab.emoji}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="animate-slide-up">
            {activeTab === "letters" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {alphabets.map((item) => (
                  <AlphabetCard
                    key={item.letter}
                    {...item}
                    onClick={() => speak(`${item.letter} for ${item.word}`)}
                  />
                ))}
              </div>
            )}

            {activeTab === "numbers" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {numbers.map((item) => (
                  <NumberCard
                    key={item.number}
                    {...item}
                    onClick={() => speak(`Number ${item.number}`)}
                  />
                ))}
              </div>
            )}

            {activeTab === "colors" && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => speak(`${color.name}. Like ${color.example}`)}
                    className="game-card"
                  >
                    <div className={`w-24 h-24 rounded-full ${color.color} shadow-lg`} />
                    <span className="text-5xl">{color.emoji}</span>
                    <span className="text-2xl font-bold">{color.name}</span>
                    <span className="text-sm text-muted-foreground">{color.example}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === "skills" && (
              <div className="grid md:grid-cols-2 gap-8">
                {dailySkills.map((skill) => (
                  <VisualLearningCard
                    key={skill.title}
                    title={skill.title}
                    emoji={skill.emoji}
                    steps={skill.steps}
                    color="bg-card shadow-card"
                  />
                ))}
              </div>
            )}

            {activeTab === "phonics" && (
              <div className="text-center">
                <div className="bg-primary/20 rounded-3xl p-10 max-w-md mx-auto">
                  <div className="text-[100px] mb-4">🗣️</div>
                  <h3 className="text-3xl font-bold mb-4">Phonics Learning</h3>
                  <p className="text-lg text-muted-foreground mb-8">
                    Learn how each letter sounds with our voice teacher!
                  </p>
                  <Link
                    to="/learn/phonics"
                    className="btn-primary-large inline-flex text-xl"
                  >
                    ▶ Start Phonics Lesson
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "abacus" && (
              <div className="text-center">
                <div className="bg-success/20 rounded-3xl p-10 max-w-md mx-auto">
                  <div className="text-[100px] mb-4">🧮</div>
                  <h3 className="text-3xl font-bold mb-4">Abacus Math</h3>
                  <p className="text-lg text-muted-foreground mb-8">
                    Learn counting and simple addition with our friendly teacher!
                  </p>
                  <Link
                    to="/learn/abacus"
                    className="btn-primary-large inline-flex text-xl"
                  >
                    ▶ Start Math Lesson
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Tip */}
          <div className="mt-10 text-center">
            <p className="inline-flex items-center gap-2 bg-success/20 text-success-foreground px-6 py-3 rounded-full text-lg">
              <span>💡</span>
              <span>Tap any card to hear it spoken!</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LearnPage;
