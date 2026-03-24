import { useState } from "react";
import { Gamepad2, Puzzle, Palette, Shapes, Scissors, Cookie } from "lucide-react";
import Layout from "@/components/layout/Layout";
import MemoryGame from "@/components/games/MemoryGame";
import ColorMatchGame from "@/components/games/ColorMatchGame";
import ShapeMatchGame from "@/components/games/ShapeMatchGame";
import FruitCuttingGame from "@/components/games/FruitCuttingGame";
import PlaydoughGame from "@/components/games/PlaydoughGame";
import { useReward } from "@/contexts/RewardContext";

type GameType = "memory" | "colors" | "shapes" | "cutting" | "playdough" | null;

const games = [
  { id: "memory" as const, title: "Memory Cards", emoji: "🃏", description: "Find matching pairs!", icon: Puzzle, gradient: "card-gradient-primary" },
  { id: "colors" as const, title: "Color Match", emoji: "🎨", description: "Match the colors!", icon: Palette, gradient: "card-gradient-success" },
  { id: "shapes" as const, title: "Shape Match", emoji: "🔷", description: "Find the shapes!", icon: Shapes, gradient: "card-gradient-calm" },
  { id: "cutting" as const, title: "Fruit Cutting", emoji: "🔪", description: "Cut into halves!", icon: Scissors, gradient: "card-gradient-joy" },
  { id: "playdough" as const, title: "Playdough Fun", emoji: "🎨", description: "Shape & sculpt!", icon: Cookie, gradient: "card-gradient-primary" },
];

const PlayPage = () => {
  const [selectedGame, setSelectedGame] = useState<GameType>(null);
  const { addStars, triggerCelebration } = useReward();

  const handleGameComplete = () => {
    addStars(1);
    triggerCelebration();
  };

  const renderGame = () => {
    switch (selectedGame) {
      case "memory": return <MemoryGame />;
      case "colors": return <ColorMatchGame />;
      case "shapes": return <ShapeMatchGame />;
      case "cutting": return <FruitCuttingGame />;
      case "playdough": return <PlaydoughGame />;
      default: return null;
    }
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-5xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <Gamepad2 className="w-10 h-10 text-primary" />
            Play & Learn 🎮
          </h1>

          {!selectedGame ? (
            <>
              <p className="text-center text-xl text-muted-foreground mb-10">Choose a fun game to play!</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {games.map((game, index) => {
                  const Icon = game.icon;
                  return (
                    <button
                      key={game.id}
                      onClick={() => setSelectedGame(game.id)}
                      className={`btn-nav w-full animate-pop-in opacity-0 ${game.gradient}`}
                      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                    >
                      <span className="text-7xl">{game.emoji}</span>
                      <Icon className="w-8 h-8 text-foreground/80" />
                      <span className="text-2xl font-bold">{game.title}</span>
                      <span className="text-muted-foreground text-lg">{game.description}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <button onClick={() => setSelectedGame(null)} className="btn-primary-large bg-muted text-foreground text-xl">
                ← Back to Games
              </button>
              <div className="bg-card rounded-3xl shadow-card p-8 w-full max-w-2xl">
                {renderGame()}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PlayPage;
