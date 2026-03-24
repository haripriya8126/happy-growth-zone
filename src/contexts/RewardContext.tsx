import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface RewardState {
  totalStars: number;
  addStars: (count: number) => void;
  showCelebration: boolean;
  celebrationMessage: string;
  triggerCelebration: (message?: string) => void;
}

const RewardContext = createContext<RewardState | null>(null);

const encouragements = [
  "Great job! 🎉",
  "Awesome work! 🌟",
  "You're amazing! ✨",
  "Keep it up! 💪",
  "Wonderful! 🌈",
  "Super star! ⭐",
  "Well done! 🏆",
  "Fantastic! 🎊",
];

export const RewardProvider = ({ children }: { children: ReactNode }) => {
  const [totalStars, setTotalStars] = useState(() => {
    const saved = localStorage.getItem("mindbloom-stars");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState("");

  const addStars = useCallback((count: number) => {
    setTotalStars((prev) => {
      const newTotal = prev + count;
      localStorage.setItem("mindbloom-stars", String(newTotal));
      return newTotal;
    });
  }, []);

  const triggerCelebration = useCallback((message?: string) => {
    const msg = message || encouragements[Math.floor(Math.random() * encouragements.length)];
    setCelebrationMessage(msg);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2500);
  }, []);

  return (
    <RewardContext.Provider value={{ totalStars, addStars, showCelebration, celebrationMessage, triggerCelebration }}>
      {children}
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center">
          {/* Confetti particles */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="absolute animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `-5%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${1.5 + Math.random()}s`,
                  fontSize: `${16 + Math.random() * 16}px`,
                }}
              >
                {["⭐", "🌟", "✨", "🎉", "🎊", "💫"][Math.floor(Math.random() * 6)]}
              </div>
            ))}
          </div>
          {/* Message */}
          <div className="bg-card/95 rounded-3xl shadow-card px-10 py-8 animate-pop-in text-center z-10">
            <div className="text-6xl mb-3">⭐</div>
            <p className="text-3xl font-extrabold text-primary">{celebrationMessage}</p>
            <p className="text-lg text-muted-foreground mt-2">+1 Star earned!</p>
          </div>
        </div>
      )}
    </RewardContext.Provider>
  );
};

export const useReward = () => {
  const ctx = useContext(RewardContext);
  if (!ctx) throw new Error("useReward must be used within RewardProvider");
  return ctx;
};
