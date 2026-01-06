import { useState, useRef } from "react";
import { Music, Play, Pause, Volume2 } from "lucide-react";
import Layout from "@/components/layout/Layout";

const nurseryRhymes = [
  { title: "Twinkle Twinkle", emoji: "⭐", color: "bg-success/30" },
  { title: "Old MacDonald", emoji: "🐄", color: "bg-secondary/30" },
  { title: "Wheels on Bus", emoji: "🚌", color: "bg-accent/30" },
  { title: "Row Your Boat", emoji: "🚣", color: "bg-calm/30" },
];

const natureSounds = [
  { title: "Rain", emoji: "🌧️", color: "bg-calm/30" },
  { title: "Ocean Waves", emoji: "🌊", color: "bg-calm/40" },
  { title: "Birds", emoji: "🐦", color: "bg-secondary/30" },
  { title: "Forest", emoji: "🌲", color: "bg-secondary/40" },
];

const animalSounds = [
  { name: "Cat", emoji: "🐱", sound: "Meow!" },
  { name: "Dog", emoji: "🐕", sound: "Woof!" },
  { name: "Cow", emoji: "🐄", sound: "Moo!" },
  { name: "Duck", emoji: "🦆", sound: "Quack!" },
  { name: "Lion", emoji: "🦁", sound: "Roar!" },
  { name: "Frog", emoji: "🐸", sound: "Ribbit!" },
  { name: "Bird", emoji: "🐦", sound: "Tweet!" },
  { name: "Pig", emoji: "🐷", sound: "Oink!" },
];

const MusicPage = () => {
  const [currentPlaying, setCurrentPlaying] = useState<string | null>(null);

  const speak = (text: string, rate = 0.8) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = 1.2;
      speechSynthesis.speak(utterance);
    }
  };

  const handleRhymeClick = (title: string) => {
    if (currentPlaying === title) {
      setCurrentPlaying(null);
      speechSynthesis.cancel();
    } else {
      setCurrentPlaying(title);
      speak(`Now playing ${title}`, 0.9);
    }
  };

  const handleAnimalClick = (animal: typeof animalSounds[0]) => {
    speak(`The ${animal.name} says ${animal.sound}`, 0.9);
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-5xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <Music className="w-10 h-10 text-primary" />
            Music & Sounds 🎵
          </h1>

          {/* Nursery Rhymes */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🎶</span> Nursery Rhymes
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {nurseryRhymes.map((rhyme) => (
                <button
                  key={rhyme.title}
                  onClick={() => handleRhymeClick(rhyme.title)}
                  className={`
                    game-card ${rhyme.color}
                    ${currentPlaying === rhyme.title ? "ring-4 ring-primary animate-pulse-soft" : ""}
                  `}
                >
                  <span className="text-5xl">{rhyme.emoji}</span>
                  <span className="font-bold text-lg">{rhyme.title}</span>
                  {currentPlaying === rhyme.title ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Nature Sounds */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🌿</span> Calm Sounds
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {natureSounds.map((sound) => (
                <button
                  key={sound.title}
                  onClick={() => handleRhymeClick(sound.title)}
                  className={`
                    game-card ${sound.color}
                    ${currentPlaying === sound.title ? "ring-4 ring-calm animate-pulse-soft" : ""}
                  `}
                >
                  <span className="text-5xl animate-float">{sound.emoji}</span>
                  <span className="font-bold text-lg">{sound.title}</span>
                  <Volume2 className="w-6 h-6" />
                </button>
              ))}
            </div>
          </section>

          {/* Animal Sounds */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🐾</span> Animal Sounds
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {animalSounds.map((animal) => (
                <button
                  key={animal.name}
                  onClick={() => handleAnimalClick(animal)}
                  className="game-card hover:animate-wiggle"
                >
                  <span className="text-5xl">{animal.emoji}</span>
                  <span className="font-bold">{animal.name}</span>
                  <span className="text-muted-foreground text-sm">{animal.sound}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Tip */}
          <div className="mt-10 text-center">
            <p className="inline-flex items-center gap-2 bg-calm/30 text-calm-foreground px-6 py-3 rounded-full text-lg">
              <span>🎧</span>
              <span>Tap to hear the sounds!</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MusicPage;
