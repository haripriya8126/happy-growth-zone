import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useReward } from "@/contexts/RewardContext";

interface MoodEntry {
  mood: string;
  emoji: string;
  date: string;
}

const moods = [
  { emoji: "😄", name: "Happy", color: "bg-success/30", message: "That's wonderful! Keep smiling! 🌟" },
  { emoji: "🙂", name: "Okay", color: "bg-calm/30", message: "You're doing great! 💙" },
  { emoji: "😢", name: "Sad", color: "bg-primary/30", message: "It's okay to feel sad. Sending hugs! 🤗" },
  { emoji: "😡", name: "Angry", color: "bg-accent/30", message: "Take deep breaths. You'll feel better soon! 💨" },
];

const MoodTrackerPage = () => {
  const [selectedMood, setSelectedMood] = useState<typeof moods[0] | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const { addStars, triggerCelebration } = useReward();

  useEffect(() => {
    const saved = localStorage.getItem("mindbloom-mood-history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const handleMoodSelect = (mood: typeof moods[0]) => {
    setSelectedMood(mood);
    setSubmitted(false);
    // Speak the mood
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`I feel ${mood.name}`);
      utterance.rate = 0.8;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const handleSubmit = () => {
    if (!selectedMood) return;
    const entry: MoodEntry = {
      mood: selectedMood.name,
      emoji: selectedMood.emoji,
      date: new Date().toISOString().split("T")[0],
    };
    const updated = [...history, entry].slice(-30); // Keep last 30 entries
    setHistory(updated);
    localStorage.setItem("mindbloom-mood-history", JSON.stringify(updated));
    setSubmitted(true);
    addStars(1);
    triggerCelebration("Thank you for sharing! 💛");
  };

  // Weekly summary
  const lastWeek = history.filter((e) => {
    const d = new Date(e.date);
    const now = new Date();
    return now.getTime() - d.getTime() < 7 * 24 * 60 * 60 * 1000;
  });

  const mostCommonMood = lastWeek.length > 0
    ? Object.entries(
        lastWeek.reduce((acc, e) => {
          acc[e.mood] = (acc[e.mood] || 0) + 1;
          return acc;
        }, {} as Record<string, number>)
      ).sort((a, b) => b[1] - a[1])[0]
    : null;

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-4xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <Heart className="w-10 h-10 text-accent" />
            How I Feel Today 😊
          </h1>

          <p className="text-center text-xl text-muted-foreground mb-10">
            Tap on how you feel right now!
          </p>

          {/* Mood Buttons */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {moods.map((mood) => (
              <button
                key={mood.name}
                onClick={() => handleMoodSelect(mood)}
                className={`
                  flex flex-col items-center gap-3 p-8 rounded-3xl 
                  transition-all duration-300 min-w-[140px]
                  ${mood.color}
                  ${selectedMood?.name === mood.name
                    ? "ring-4 ring-primary scale-110 shadow-card"
                    : "shadow-soft hover:scale-105"
                  }
                `}
              >
                <span className="text-7xl">{mood.emoji}</span>
                <span className="text-xl font-bold">{mood.name}</span>
              </button>
            ))}
          </div>

          {/* Selected Mood Feedback */}
          {selectedMood && !submitted && (
            <div className="text-center animate-pop-in mb-10">
              <div className={`inline-flex flex-col items-center gap-4 px-10 py-8 rounded-3xl shadow-card ${selectedMood.color}`}>
                <span className="text-7xl">{selectedMood.emoji}</span>
                <p className="text-2xl font-bold">I feel {selectedMood.name}</p>
                <p className="text-lg text-muted-foreground">{selectedMood.message}</p>
                <button
                  onClick={handleSubmit}
                  className="btn-primary-large mt-2"
                >
                  Save My Mood ✨
                </button>
              </div>
            </div>
          )}

          {/* Thank You Message */}
          {submitted && (
            <div className="text-center animate-pop-in mb-10">
              <div className="inline-flex flex-col items-center gap-4 px-10 py-8 rounded-3xl shadow-card bg-success/20">
                <span className="text-7xl">💛</span>
                <p className="text-3xl font-extrabold text-success-foreground">Thank you for sharing!</p>
                <p className="text-lg text-muted-foreground">Your feelings matter. You earned a star! ⭐</p>
              </div>
            </div>
          )}

          {/* Weekly Summary */}
          {lastWeek.length > 0 && (
            <div className="bg-card rounded-3xl shadow-card p-8 mt-8">
              <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                📊 Your Week
              </h2>

              {/* Mood dots for the week */}
              <div className="flex justify-center gap-3 mb-6 flex-wrap">
                {lastWeek.slice(-7).map((entry, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="text-4xl">{entry.emoji}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(entry.date).toLocaleDateString("en", { weekday: "short" })}
                    </span>
                  </div>
                ))}
              </div>

              {mostCommonMood && (
                <p className="text-center text-lg text-muted-foreground">
                  You felt <span className="font-bold text-foreground">{mostCommonMood[0]}</span> most days this week 😊
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MoodTrackerPage;
