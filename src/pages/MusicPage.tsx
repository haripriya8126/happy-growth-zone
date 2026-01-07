import { useState, useRef, useCallback } from "react";
import { Music, Play, Pause, Volume2, Square } from "lucide-react";
import Layout from "@/components/layout/Layout";

// Twinkle Twinkle melody notes (frequency in Hz) and durations
const twinkleMelody = [
  // "Twinkle twinkle little star"
  { note: 261.63, duration: 0.4 }, // C - Twin
  { note: 261.63, duration: 0.4 }, // C - kle
  { note: 392.00, duration: 0.4 }, // G - twin
  { note: 392.00, duration: 0.4 }, // G - kle
  { note: 440.00, duration: 0.4 }, // A - lit
  { note: 440.00, duration: 0.4 }, // A - tle
  { note: 392.00, duration: 0.8 }, // G - star
  // "How I wonder what you are"
  { note: 349.23, duration: 0.4 }, // F - How
  { note: 349.23, duration: 0.4 }, // F - I
  { note: 329.63, duration: 0.4 }, // E - won
  { note: 329.63, duration: 0.4 }, // E - der
  { note: 293.66, duration: 0.4 }, // D - what
  { note: 293.66, duration: 0.4 }, // D - you
  { note: 261.63, duration: 0.8 }, // C - are
  // "Up above the world so high"
  { note: 392.00, duration: 0.4 }, // G - Up
  { note: 392.00, duration: 0.4 }, // G - a
  { note: 349.23, duration: 0.4 }, // F - bove
  { note: 349.23, duration: 0.4 }, // F - the
  { note: 329.63, duration: 0.4 }, // E - world
  { note: 329.63, duration: 0.4 }, // E - so
  { note: 293.66, duration: 0.8 }, // D - high
  // "Like a diamond in the sky"
  { note: 392.00, duration: 0.4 }, // G - Like
  { note: 392.00, duration: 0.4 }, // G - a
  { note: 349.23, duration: 0.4 }, // F - dia
  { note: 349.23, duration: 0.4 }, // F - mond
  { note: 329.63, duration: 0.4 }, // E - in
  { note: 329.63, duration: 0.4 }, // E - the
  { note: 293.66, duration: 0.8 }, // D - sky
  // "Twinkle twinkle little star"
  { note: 261.63, duration: 0.4 }, // C
  { note: 261.63, duration: 0.4 }, // C
  { note: 392.00, duration: 0.4 }, // G
  { note: 392.00, duration: 0.4 }, // G
  { note: 440.00, duration: 0.4 }, // A
  { note: 440.00, duration: 0.4 }, // A
  { note: 392.00, duration: 0.8 }, // G
  // "How I wonder what you are"
  { note: 349.23, duration: 0.4 }, // F
  { note: 349.23, duration: 0.4 }, // F
  { note: 329.63, duration: 0.4 }, // E
  { note: 329.63, duration: 0.4 }, // E
  { note: 293.66, duration: 0.4 }, // D
  { note: 293.66, duration: 0.4 }, // D
  { note: 261.63, duration: 0.8 }, // C
];

const nurseryRhymes = [
  { title: "Twinkle Twinkle", emoji: "⭐", color: "bg-success/30", hasMusic: true },
  { title: "Old MacDonald", emoji: "🐄", color: "bg-secondary/30", hasMusic: false },
  { title: "Wheels on Bus", emoji: "🚌", color: "bg-accent/30", hasMusic: false },
  { title: "Row Your Boat", emoji: "🚣", color: "bg-calm/30", hasMusic: false },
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
  const [currentNote, setCurrentNote] = useState<number>(-1);
  const audioContextRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);

  const speak = (text: string, rate = 0.8) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = 1.2;
      speechSynthesis.speak(utterance);
    }
  };

  const playTwinkleMelody = useCallback(async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    isPlayingRef.current = true;
    
    let currentTime = ctx.currentTime;
    
    for (let i = 0; i < twinkleMelody.length; i++) {
      if (!isPlayingRef.current) break;
      
      const { note, duration } = twinkleMelody[i];
      
      // Create oscillator for main tone
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(note, currentTime);
      
      // Envelope for softer sound
      gainNode.gain.setValueAtTime(0, currentTime);
      gainNode.gain.linearRampToValueAtTime(0.3, currentTime + 0.05);
      gainNode.gain.linearRampToValueAtTime(0.2, currentTime + duration * 0.7);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + duration);
      
      oscillator.start(currentTime);
      oscillator.stop(currentTime + duration);
      
      // Update visual indicator
      setCurrentNote(i);
      
      currentTime += duration;
      
      // Wait for note to complete
      await new Promise(resolve => setTimeout(resolve, duration * 1000));
    }
    
    setCurrentNote(-1);
    setCurrentPlaying(null);
    isPlayingRef.current = false;
  }, []);

  const stopMusic = useCallback(() => {
    isPlayingRef.current = false;
    setCurrentPlaying(null);
    setCurrentNote(-1);
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  const handleRhymeClick = async (title: string, hasMusic?: boolean) => {
    if (currentPlaying === title) {
      stopMusic();
      speechSynthesis.cancel();
    } else {
      stopMusic();
      setCurrentPlaying(title);
      
      if (title === "Twinkle Twinkle" && hasMusic) {
        await playTwinkleMelody();
      } else {
        speak(`Now playing ${title}`, 0.9);
      }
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
                  onClick={() => handleRhymeClick(rhyme.title, rhyme.hasMusic)}
                  className={`
                    game-card ${rhyme.color}
                    ${currentPlaying === rhyme.title ? "ring-4 ring-primary animate-pulse-soft" : ""}
                  `}
                >
                  <span className="text-5xl">{rhyme.emoji}</span>
                  <span className="font-bold text-lg">{rhyme.title}</span>
                  {rhyme.hasMusic && (
                    <span className="text-xs bg-primary/20 px-2 py-1 rounded-full">🎵 With Music!</span>
                  )}
                  {currentPlaying === rhyme.title ? (
                    <Square className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </button>
              ))}
            </div>
            
            {/* Musical Note Visualization */}
            {currentPlaying === "Twinkle Twinkle" && (
              <div className="mt-6 p-6 bg-success/20 rounded-3xl">
                <p className="text-center font-bold text-lg mb-4">🎵 Now Playing: Twinkle Twinkle Little Star 🎵</p>
                <div className="flex justify-center gap-1 flex-wrap">
                  {twinkleMelody.slice(0, 14).map((_, i) => (
                    <div
                      key={i}
                      className={`w-6 h-12 rounded-lg transition-all duration-200 ${
                        currentNote === i 
                          ? "bg-primary scale-125 shadow-lg" 
                          : currentNote > i 
                            ? "bg-primary/50" 
                            : "bg-primary/20"
                      }`}
                      style={{ height: `${20 + (i % 7) * 8}px` }}
                    />
                  ))}
                </div>
                <p className="text-center mt-4 text-muted-foreground">
                  ⭐ Twinkle, twinkle, little star... ⭐
                </p>
              </div>
            )}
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
