import { useState, useRef, useCallback, useEffect } from "react";
import { Music, Play, Volume2, Square, Pause } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

// Note frequencies
const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, B4 = 493.88;
const C5 = 523.25, D5 = 587.33, E5 = 659.25;

// Twinkle Twinkle melody
const twinkleMelody = [
  { note: C4, duration: 0.4 }, { note: C4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 },
  { note: A4, duration: 0.4 }, { note: A4, duration: 0.4 }, { note: G4, duration: 0.8 },
  { note: F4, duration: 0.4 }, { note: F4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 },
  { note: D4, duration: 0.4 }, { note: D4, duration: 0.4 }, { note: C4, duration: 0.8 },
];

// Old MacDonald melody
const oldMacdonaldMelody = [
  { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: D4, duration: 0.4 },
  { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: D4, duration: 0.6 },
  { note: B4, duration: 0.4 }, { note: B4, duration: 0.4 }, { note: A4, duration: 0.4 }, { note: A4, duration: 0.4 },
  { note: G4, duration: 0.8 },
];

// Wheels on the Bus melody
const wheelsMelody = [
  { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 },
  { note: C5, duration: 0.4 }, { note: C5, duration: 0.4 }, { note: G4, duration: 0.5 },
  { note: E5, duration: 0.3 }, { note: E5, duration: 0.3 }, { note: D5, duration: 0.3 }, { note: D5, duration: 0.3 },
  { note: C5, duration: 0.8 },
];

// Row Row Row Your Boat melody
const rowBoatMelody = [
  { note: C4, duration: 0.5 }, { note: C4, duration: 0.5 }, { note: C4, duration: 0.4 }, { note: D4, duration: 0.2 },
  { note: E4, duration: 0.5 },
  { note: E4, duration: 0.4 }, { note: D4, duration: 0.2 }, { note: E4, duration: 0.4 }, { note: F4, duration: 0.2 },
  { note: G4, duration: 0.8 },
];

const melodies: Record<string, typeof twinkleMelody> = {
  "Twinkle Twinkle": twinkleMelody,
  "Old MacDonald": oldMacdonaldMelody,
  "Wheels on Bus": wheelsMelody,
  "Row Your Boat": rowBoatMelody,
};

const fullLyrics: Record<string, string[]> = {
  "Twinkle Twinkle": [
    "Twinkle, twinkle, little star,",
    "How I wonder what you are!",
    "Up above the world so high,",
    "Like a diamond in the sky.",
  ],
  "Old MacDonald": [
    "Old MacDonald had a farm,",
    "E-I-E-I-O!",
    "And on his farm he had a cow,",
    "E-I-E-I-O!",
  ],
  "Wheels on Bus": [
    "The wheels on the bus go",
    "round and round,",
    "round and round,",
    "all through the town!",
  ],
  "Row Your Boat": [
    "Row, row, row your boat,",
    "gently down the stream.",
    "Merrily, merrily, merrily,",
    "life is but a dream!",
  ],
};

const nurseryRhymes = [
  { title: "Twinkle Twinkle", emoji: "⭐", color: "bg-success/30" },
  { title: "Old MacDonald", emoji: "🐄", color: "bg-secondary/30" },
  { title: "Wheels on Bus", emoji: "🚌", color: "bg-accent/30" },
  { title: "Row Your Boat", emoji: "🚣", color: "bg-calm/30" },
];

// Separate calm sounds with individual controls
const calmSounds = [
  { id: "rain", title: "Rain", emoji: "🌧️", description: "Gentle rain drops" },
  { id: "ocean", title: "Ocean", emoji: "🌊", description: "Calm ocean waves" },
  { id: "birds", title: "Birds", emoji: "🐦", description: "Cheerful bird songs" },
  { id: "wind", title: "Wind", emoji: "🌬️", description: "Soft wind sounds" },
];

const animalSounds = [
  { name: "Cat", emoji: "🐱", sound: "Meow!", freq: 600 },
  { name: "Dog", emoji: "🐕", sound: "Woof!", freq: 300 },
  { name: "Cow", emoji: "🐄", sound: "Moo!", freq: 150 },
  { name: "Duck", emoji: "🦆", sound: "Quack!", freq: 500 },
  { name: "Lion", emoji: "🦁", sound: "Roar!", freq: 100 },
  { name: "Frog", emoji: "🐸", sound: "Ribbit!", freq: 400 },
  { name: "Bird", emoji: "🐦", sound: "Tweet!", freq: 1000 },
  { name: "Pig", emoji: "🐷", sound: "Oink!", freq: 350 },
];

const MusicPage = () => {
  const [currentPlaying, setCurrentPlaying] = useState<string | null>(null);
  const [currentNote, setCurrentNote] = useState<number>(-1);
  const [currentLyricLine, setCurrentLyricLine] = useState<number>(0);
  const [activeCalmSound, setActiveCalmSound] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playMelody = useCallback(async (title: string, melody: typeof twinkleMelody) => {
    const ctx = getAudioContext();
    isPlayingRef.current = true;
    setCurrentLyricLine(0);
    
    const lyrics = fullLyrics[title] || [];
    const notesPerLine = Math.ceil(melody.length / lyrics.length);
    
    for (let i = 0; i < melody.length; i++) {
      if (!isPlayingRef.current) break;
      
      const { note, duration } = melody[i];
      const currentTime = ctx.currentTime;
      
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(note, currentTime);
      
      gainNode.gain.setValueAtTime(0, currentTime);
      gainNode.gain.linearRampToValueAtTime(0.3, currentTime + 0.03);
      gainNode.gain.linearRampToValueAtTime(0.2, currentTime + duration * 0.6);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + duration * 0.95);
      
      oscillator.start(currentTime);
      oscillator.stop(currentTime + duration);
      
      setCurrentNote(i);
      
      // Update lyric line
      const newLine = Math.floor(i / notesPerLine);
      if (newLine !== currentLyricLine && newLine < lyrics.length) {
        setCurrentLyricLine(newLine);
      }
      
      await new Promise(resolve => setTimeout(resolve, duration * 1000));
    }
    
    setCurrentNote(-1);
    setCurrentPlaying(null);
    setCurrentLyricLine(0);
    isPlayingRef.current = false;
  }, [getAudioContext, currentLyricLine]);

  // Nature sound generators
  const createNoise = useCallback((type: string) => {
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 10;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === "rain") {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
        if (Math.random() > 0.9997) data[i] *= 3;
      }
    } else if (type === "ocean") {
      for (let i = 0; i < bufferSize; i++) {
        const wave = Math.sin(i / (ctx.sampleRate * 3)) * 0.5 + 0.5;
        data[i] = (Math.random() * 2 - 1) * wave * 0.4;
      }
    } else if (type === "birds") {
      for (let i = 0; i < bufferSize; i++) {
        const chirp = Math.sin(i * 0.05) * Math.sin(i * 0.001);
        data[i] = chirp * 0.2 + (Math.random() * 0.05);
      }
    } else if (type === "wind") {
      for (let i = 0; i < bufferSize; i++) {
        const wind = Math.sin(i / 1000) * 0.1;
        const rustle = (Math.random() - 0.5) * 0.15;
        data[i] = wind + rustle;
      }
    }

    return buffer;
  }, [getAudioContext]);

  const playCalmSound = useCallback((id: string) => {
    const ctx = getAudioContext();
    
    const buffer = createNoise(id);
    const source = ctx.createBufferSource();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    source.buffer = buffer;
    source.loop = true;
    
    filter.type = 'lowpass';
    filter.frequency.value = id === "birds" ? 4000 : 1500;
    
    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1);
    
    source.start();
    
    noiseNodeRef.current = source;
    gainNodeRef.current = gainNode;
    setActiveCalmSound(id);
  }, [getAudioContext, createNoise]);

  const stopCalmSound = useCallback(() => {
    if (noiseNodeRef.current) {
      noiseNodeRef.current.stop();
      noiseNodeRef.current = null;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current = null;
    }
    setActiveCalmSound(null);
  }, []);

  const playAnimalSound = useCallback((animal: typeof animalSounds[0]) => {
    const ctx = getAudioContext();
    const currentTime = ctx.currentTime;
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    if (animal.name === "Cat") {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(700, currentTime);
      oscillator.frequency.linearRampToValueAtTime(500, currentTime + 0.4);
      gainNode.gain.setValueAtTime(0.3, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.5);
    } else if (animal.name === "Dog") {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(200, currentTime);
      oscillator.frequency.setValueAtTime(350, currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.2, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.4);
    } else if (animal.name === "Cow") {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(120, currentTime);
      oscillator.frequency.linearRampToValueAtTime(100, currentTime + 0.8);
      gainNode.gain.setValueAtTime(0.2, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 1);
    } else if (animal.name === "Duck") {
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(400, currentTime);
      oscillator.frequency.setValueAtTime(350, currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.15, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.2);
    } else if (animal.name === "Lion") {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(80, currentTime);
      oscillator.frequency.linearRampToValueAtTime(60, currentTime + 0.8);
      gainNode.gain.setValueAtTime(0.3, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 1);
    } else if (animal.name === "Frog") {
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(300, currentTime);
      oscillator.frequency.setValueAtTime(200, currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.2, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.3);
    } else if (animal.name === "Bird") {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(1200, currentTime);
      oscillator.frequency.setValueAtTime(1500, currentTime + 0.05);
      oscillator.frequency.setValueAtTime(1000, currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.2, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.15);
    } else if (animal.name === "Pig") {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(300, currentTime);
      oscillator.frequency.setValueAtTime(400, currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.2, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.4);
    }
    
    oscillator.start(currentTime);
    oscillator.stop(currentTime + 1.5);
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`The ${animal.name} says ${animal.sound}`);
      utterance.rate = 0.9;
      utterance.pitch = 1.2;
      setTimeout(() => speechSynthesis.speak(utterance), 500);
    }
  }, [getAudioContext]);

  const stopAllSounds = useCallback(() => {
    isPlayingRef.current = false;
    setCurrentPlaying(null);
    setCurrentNote(-1);
    setCurrentLyricLine(0);
    speechSynthesis.cancel();
    stopCalmSound();
  }, [stopCalmSound]);

  const handleRhymeClick = async (rhyme: typeof nurseryRhymes[0]) => {
    if (currentPlaying === rhyme.title) {
      stopAllSounds();
    } else {
      stopAllSounds();
      setCurrentPlaying(rhyme.title);
      const melody = melodies[rhyme.title];
      if (melody) {
        await playMelody(rhyme.title, melody);
      }
    }
  };

  const handleCalmSoundClick = (id: string) => {
    if (activeCalmSound === id) {
      stopCalmSound();
    } else {
      stopCalmSound();
      playCalmSound(id);
    }
  };

  useEffect(() => {
    return () => {
      stopAllSounds();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopAllSounds]);

  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-5xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <Music className="w-10 h-10 text-primary" />
            Music & Sounds 🎵
          </h1>

          {/* Nursery Rhymes with Lyrics */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🎶</span> Nursery Rhymes with Lyrics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {nurseryRhymes.map((rhyme) => (
                <button
                  key={rhyme.title}
                  onClick={() => handleRhymeClick(rhyme)}
                  className={`
                    game-card ${rhyme.color}
                    ${currentPlaying === rhyme.title ? "ring-4 ring-primary animate-pulse-soft" : ""}
                  `}
                >
                  <span className="text-5xl">{rhyme.emoji}</span>
                  <span className="font-bold text-lg">{rhyme.title}</span>
                  <span className="text-xs bg-primary/20 px-2 py-1 rounded-full">🎵 With Lyrics</span>
                  {currentPlaying === rhyme.title ? (
                    <Square className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </button>
              ))}
            </div>
            
            {/* Lyrics Display */}
            {currentPlaying && fullLyrics[currentPlaying] && (
              <div className="mt-6 p-6 bg-success/20 rounded-3xl">
                <p className="text-center font-bold text-lg mb-4">🎵 Now Playing: {currentPlaying} 🎵</p>
                
                {/* Note visualization */}
                <div className="flex justify-center gap-1 flex-wrap mb-6">
                  {melodies[currentPlaying].slice(0, 14).map((_, i) => (
                    <div
                      key={i}
                      className={`w-4 md:w-6 rounded-lg transition-all duration-150 ${
                        currentNote === i 
                          ? "bg-primary scale-125 shadow-lg" 
                          : currentNote > i 
                            ? "bg-primary/50" 
                            : "bg-primary/20"
                      }`}
                      style={{ height: `${20 + (i % 8) * 6}px` }}
                    />
                  ))}
                </div>
                
                {/* Lyrics with highlighting */}
                <div className="text-center space-y-2">
                  {fullLyrics[currentPlaying].map((line, i) => (
                    <p
                      key={i}
                      className={`text-xl transition-all duration-300 ${
                        i === currentLyricLine 
                          ? "text-primary font-bold scale-110" 
                          : "text-muted-foreground"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Calm Sounds - Separate Buttons */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🌿</span> Calm Sounds
            </h2>
            <p className="text-muted-foreground mb-4 text-center">
              Tap a sound to play. Tap again to stop. Each sound plays separately.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {calmSounds.map((sound) => (
                <button
                  key={sound.id}
                  onClick={() => handleCalmSoundClick(sound.id)}
                  className={`
                    flex flex-col items-center gap-3 p-6 rounded-3xl transition-all duration-300
                    ${activeCalmSound === sound.id 
                      ? "bg-calm/40 ring-4 ring-calm shadow-lg scale-105" 
                      : "bg-calm/20 hover:bg-calm/30 hover:scale-105"
                    }
                  `}
                >
                  <span className="text-6xl">{sound.emoji}</span>
                  <span className="font-bold text-xl">{sound.title}</span>
                  <span className="text-sm text-muted-foreground">{sound.description}</span>
                  {activeCalmSound === sound.id ? (
                    <div className="flex items-center gap-2 text-calm">
                      <Pause className="w-5 h-5" />
                      <span className="font-bold">Playing...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Play className="w-5 h-5" />
                      <span>Tap to play</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Animal Sounds */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🐾</span> Animal Sounds
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {animalSounds.map((animal) => (
                <button
                  key={animal.name}
                  onClick={() => playAnimalSound(animal)}
                  className="game-card bg-secondary/20"
                >
                  <span className="text-5xl">{animal.emoji}</span>
                  <span className="font-bold">{animal.name}</span>
                  <span className="text-sm text-muted-foreground">{animal.sound}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Tip */}
          <div className="text-center">
            <p className="inline-flex items-center gap-2 bg-success/20 text-success-foreground px-6 py-3 rounded-full text-lg">
              <Volume2 className="w-5 h-5" />
              <span>Tap any card to hear the sound!</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MusicPage;
