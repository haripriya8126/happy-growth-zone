import { useState, useEffect, useCallback, useRef } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SoundCard {
  id: number;
  name: string;
  emoji: string;
  frequency: number;
  isMatched: boolean;
}

const soundItems = [
  { name: "Cat", emoji: "🐱", frequency: 600 },
  { name: "Dog", emoji: "🐶", frequency: 300 },
  { name: "Bird", emoji: "🐦", frequency: 1000 },
];

const SoundMatchGame = () => {
  const [cards, setCards] = useState<SoundCard[]>([]);
  const [currentSoundIndex, setCurrentSoundIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showFeedback, setShowFeedback] = useState<"correct" | "wrong" | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playSound = useCallback((frequency: number) => {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  }, [getAudioContext]);

  const initGame = () => {
    const shuffled = [...soundItems]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        ...item,
        isMatched: false,
      }));
    setCards(shuffled);
    setScore(0);
    setAttempts(0);
    setShowFeedback(null);
    pickNewSound(shuffled);
  };

  const pickNewSound = (currentCards: SoundCard[]) => {
    const unmatched = currentCards.filter(c => !c.isMatched);
    if (unmatched.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * unmatched.length);
    const cardIndex = currentCards.findIndex(c => c.id === unmatched[randomIndex].id);
    setCurrentSoundIndex(cardIndex);
  };

  useEffect(() => {
    initGame();
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const playCurrentSound = () => {
    if (currentSoundIndex !== null) {
      playSound(cards[currentSoundIndex].frequency);
    }
  };

  const handleCardClick = (index: number) => {
    if (cards[index].isMatched || currentSoundIndex === null) return;
    
    setAttempts(prev => prev + 1);
    
    if (index === currentSoundIndex) {
      // Correct!
      setShowFeedback("correct");
      const newCards = [...cards];
      newCards[index].isMatched = true;
      setCards(newCards);
      setScore(prev => prev + 1);
      
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(`Yes! That's the ${cards[index].name}!`);
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
      }
      
      setTimeout(() => {
        setShowFeedback(null);
        pickNewSound(newCards);
      }, 1500);
    } else {
      // Wrong
      setShowFeedback("wrong");
      setTimeout(() => setShowFeedback(null), 1000);
    }
  };

  const allMatched = cards.every(c => c.isMatched);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">🎵 Sound Match Game</h3>
        <p className="text-muted-foreground">Listen to the sound and find the match!</p>
      </div>

      <div className="flex items-center gap-4 text-xl">
        <span className="font-bold">Score: {score}/{soundItems.length}</span>
      </div>

      {!allMatched && (
        <Button
          onClick={playCurrentSound}
          size="lg"
          className="btn-primary-large"
        >
          <Volume2 className="w-8 h-8 mr-2" />
          Play Sound 🔊
        </Button>
      )}

      {showFeedback && (
        <div className={`text-3xl font-bold ${showFeedback === "correct" ? "text-success" : "text-destructive"}`}>
          {showFeedback === "correct" ? "✅ Correct!" : "❌ Try Again!"}
        </div>
      )}

      {allMatched ? (
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold text-success">You Got Them All!</h3>
          <p className="text-muted-foreground mb-4">Attempts: {attempts}</p>
          <Button onClick={initGame} size="lg" className="btn-primary-large">
            🔄 Play Again
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(index)}
              disabled={card.isMatched}
              className={`
                w-24 h-24 rounded-2xl text-5xl
                flex items-center justify-center
                transition-all duration-300
                ${card.isMatched 
                  ? "bg-success/20 opacity-60" 
                  : "bg-card shadow-card hover:scale-105 hover:shadow-lg"
                }
              `}
            >
              {card.emoji}
            </button>
          ))}
        </div>
      )}

      <button
        onClick={initGame}
        className="text-lg font-bold text-muted-foreground hover:text-foreground"
      >
        🔄 Reset Game
      </button>
    </div>
  );
};

export default SoundMatchGame;
