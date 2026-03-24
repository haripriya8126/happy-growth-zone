import { useState } from "react";
import { Smile, Heart, ThumbsUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import EmotionCard from "@/components/emotions/EmotionCard";
import { useReward } from "@/contexts/RewardContext";

const emotions = [
  { emoji: "😊", name: "Happy", color: "bg-success/30", message: "That's wonderful! Keep smiling!" },
  { emoji: "😢", name: "Sad", color: "bg-calm/30", message: "It's okay to feel sad. Hugs for you! 🤗" },
  { emoji: "😡", name: "Angry", color: "bg-accent/30", message: "Take deep breaths. It will be okay. 💨" },
  { emoji: "😨", name: "Scared", color: "bg-primary/30", message: "You are safe. We are here for you! 🛡️" },
  { emoji: "😌", name: "Calm", color: "bg-secondary/30", message: "Peace and calm. Breathe slowly. 🌿" },
  { emoji: "🥰", name: "Loved", color: "bg-joy/30", message: "You are loved so much! 💕" },
  { emoji: "😴", name: "Tired", color: "bg-muted", message: "Rest is important. Take it easy! 💤" },
  { emoji: "🤔", name: "Confused", color: "bg-primary/20", message: "It's okay to ask for help! 🙋" },
];

const calmingActivities = [
  { emoji: "🌬️", title: "Breathe", description: "Take 3 deep breaths slowly" },
  { emoji: "🎵", title: "Listen", description: "Play soft music" },
  { emoji: "🤗", title: "Hug", description: "Hug someone you love" },
  { emoji: "🎨", title: "Draw", description: "Draw how you feel" },
  { emoji: "🚶", title: "Walk", description: "Take a gentle walk" },
  { emoji: "💧", title: "Drink", description: "Have a glass of water" },
];

const EmotionsPage = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<typeof emotions[0] | null>(null);
  const { addStars, triggerCelebration } = useReward();

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const handleEmotionClick = (emotion: typeof emotions[0]) => {
    setSelectedEmotion(emotion);
    speak(`I feel ${emotion.name}. ${emotion.message}`);
    addStars(1);
    triggerCelebration("You shared your feelings! 💛");
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-5xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <Smile className="w-10 h-10 text-primary" />
            How Are You Feeling? 😊
          </h1>

          <p className="text-center text-xl text-muted-foreground mb-10">
            Tap on how you feel today
          </p>

          {/* Emotion Cards */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {emotions.map((emotion, index) => (
              <EmotionCard
                key={emotion.name}
                emoji={emotion.emoji}
                name={emotion.name}
                color={emotion.color}
                isSelected={selectedEmotion?.name === emotion.name}
                onClick={() => handleEmotionClick(emotion)}
                delay={index * 100}
              />
            ))}
          </div>

          {/* Feedback Message */}
          {selectedEmotion && (
            <div className="flex flex-col items-center gap-6 animate-pop-in mb-12">
              <div className={`
                flex items-center gap-4 px-8 py-6 rounded-3xl shadow-card
                ${selectedEmotion.color}
              `}>
                <span className="text-6xl animate-bounce-soft">{selectedEmotion.emoji}</span>
                <div>
                  <p className="text-2xl font-bold">I feel {selectedEmotion.name}</p>
                  <p className="text-lg text-muted-foreground">{selectedEmotion.message}</p>
                </div>
              </div>
            </div>
          )}

          {/* Calming Activities */}
          <div className="bg-card rounded-3xl shadow-card p-8">
            <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
              <Heart className="w-7 h-7 text-accent" />
              Things That Can Help
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {calmingActivities.map((activity) => (
                <button
                  key={activity.title}
                  onClick={() => speak(`${activity.title}. ${activity.description}`)}
                  className="flex flex-col items-center gap-2 p-5 bg-muted rounded-2xl hover:scale-105 transition-transform"
                >
                  <span className="text-5xl">{activity.emoji}</span>
                  <span className="font-bold text-lg">{activity.title}</span>
                  <span className="text-sm text-muted-foreground text-center">{activity.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Encouragement */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 bg-joy/30 px-8 py-4 rounded-full animate-pulse-soft">
              <ThumbsUp className="w-8 h-8 text-joy-foreground" />
              <span className="text-xl font-bold">You are amazing just the way you are! 🌟</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EmotionsPage;
