import { useState } from "react";
import { BookOpen, Type, Hash, Palette, Sparkles, Volume2, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import AlphabetCard from "@/components/learning/AlphabetCard";
import NumberCard from "@/components/learning/NumberCard";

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
  { title: "Brushing Teeth", emoji: "🪥", steps: ["Get toothbrush", "Add toothpaste", "Brush gently", "Rinse mouth"] },
  { title: "Washing Hands", emoji: "🧼", steps: ["Turn on water", "Add soap", "Rub hands", "Rinse and dry"] },
  { title: "Getting Dressed", emoji: "👕", steps: ["Pick clothes", "Put on shirt", "Put on pants", "Put on shoes"] },
  { title: "Eating Meals", emoji: "🍽️", steps: ["Sit at table", "Use spoon/fork", "Chew slowly", "Say thank you"] },
];

type TabType = "letters" | "numbers" | "colors" | "skills" | "phonics" | "abacus";

const LearnPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>("letters");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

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
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedItem(null);
                  }}
                  className={`
                    flex items-center gap-2 px-6 py-4 rounded-2xl text-lg font-bold
                    transition-all duration-300
                    ${activeTab === tab.id
                      ? "bg-primary text-primary-foreground shadow-lg scale-105"
                      : "bg-card shadow-md hover:shadow-lg"
                    }
                  `}
                >
                  <span className="text-2xl">{tab.emoji}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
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
                    <div className={`w-20 h-20 rounded-full ${color.color} shadow-lg`} />
                    <span className="text-4xl">{color.emoji}</span>
                    <span className="text-2xl font-bold">{color.name}</span>
                    <span className="text-sm text-muted-foreground">{color.example}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === "skills" && (
              <div className="grid md:grid-cols-2 gap-6">
                {dailySkills.map((skill) => (
                  <div
                    key={skill.title}
                    className="bg-card rounded-3xl shadow-card p-6"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-5xl">{skill.emoji}</span>
                      <h3 className="text-2xl font-bold">{skill.title}</h3>
                    </div>
                    <ol className="space-y-3">
                      {skill.steps.map((step, index) => (
                        <li
                          key={index}
                          className="flex items-center gap-4 p-3 bg-muted rounded-xl"
                        >
                          <span className="w-10 h-10 flex items-center justify-center bg-secondary text-secondary-foreground rounded-full font-bold text-lg">
                            {index + 1}
                          </span>
                          <span className="text-lg">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "phonics" && (
              <div className="text-center">
                <div className="bg-primary/20 rounded-3xl p-8 max-w-md mx-auto">
                  <div className="text-8xl mb-4">🗣️</div>
                  <h3 className="text-2xl font-bold mb-4">Phonics Learning</h3>
                  <p className="text-muted-foreground mb-6">
                    Learn how each letter sounds with our voice teacher!
                  </p>
                  <Link
                    to="/learn/phonics"
                    className="btn-primary-large inline-flex"
                  >
                    Start Phonics Lesson
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "abacus" && (
              <div className="text-center">
                <div className="bg-success/20 rounded-3xl p-8 max-w-md mx-auto">
                  <div className="text-8xl mb-4">🧮</div>
                  <h3 className="text-2xl font-bold mb-4">Abacus Math</h3>
                  <p className="text-muted-foreground mb-6">
                    Learn counting and simple addition with our friendly teacher!
                  </p>
                  <Link
                    to="/learn/abacus"
                    className="btn-primary-large inline-flex"
                  >
                    Start Math Lesson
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
