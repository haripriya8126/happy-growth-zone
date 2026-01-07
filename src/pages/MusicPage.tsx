import { useState, useRef, useCallback, useEffect } from "react";
import { Music, Play, Volume2, Square } from "lucide-react";
import Layout from "@/components/layout/Layout";

// Note frequencies
const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, B4 = 493.88;
const C5 = 523.25, D5 = 587.33, E5 = 659.25;

// Twinkle Twinkle melody
const twinkleMelody = [
  { note: C4, duration: 0.4 }, { note: C4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 },
  { note: A4, duration: 0.4 }, { note: A4, duration: 0.4 }, { note: G4, duration: 0.8 },
  { note: F4, duration: 0.4 }, { note: F4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 },
  { note: D4, duration: 0.4 }, { note: D4, duration: 0.4 }, { note: C4, duration: 0.8 },
  { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: F4, duration: 0.4 }, { note: F4, duration: 0.4 },
  { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: D4, duration: 0.8 },
  { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: F4, duration: 0.4 }, { note: F4, duration: 0.4 },
  { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: D4, duration: 0.8 },
  { note: C4, duration: 0.4 }, { note: C4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 },
  { note: A4, duration: 0.4 }, { note: A4, duration: 0.4 }, { note: G4, duration: 0.8 },
  { note: F4, duration: 0.4 }, { note: F4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 },
  { note: D4, duration: 0.4 }, { note: D4, duration: 0.4 }, { note: C4, duration: 0.8 },
];

// Old MacDonald melody (E-I-E-I-O pattern)
const oldMacdonaldMelody = [
  { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: D4, duration: 0.4 },
  { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: D4, duration: 0.6 },
  { note: B4, duration: 0.4 }, { note: B4, duration: 0.4 }, { note: A4, duration: 0.4 }, { note: A4, duration: 0.4 },
  { note: G4, duration: 0.8 },
  { note: D4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 },
  { note: D4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: E4, duration: 0.4 }, { note: D4, duration: 0.6 },
  { note: B4, duration: 0.4 }, { note: B4, duration: 0.4 }, { note: A4, duration: 0.4 }, { note: A4, duration: 0.4 },
  { note: G4, duration: 0.8 },
  { note: D4, duration: 0.3 }, { note: D4, duration: 0.3 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 },
  { note: G4, duration: 0.8 },
  { note: D4, duration: 0.3 }, { note: D4, duration: 0.3 }, { note: G4, duration: 0.4 }, { note: G4, duration: 0.4 },
  { note: G4, duration: 0.8 },
];

// Wheels on the Bus melody
const wheelsMelody = [
  { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 },
  { note: C5, duration: 0.4 }, { note: C5, duration: 0.4 }, { note: G4, duration: 0.5 },
  { note: E5, duration: 0.3 }, { note: E5, duration: 0.3 }, { note: D5, duration: 0.3 }, { note: D5, duration: 0.3 },
  { note: C5, duration: 0.8 },
  { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 }, { note: G4, duration: 0.3 },
  { note: C5, duration: 0.4 }, { note: C5, duration: 0.4 }, { note: G4, duration: 0.5 },
  { note: D5, duration: 0.4 }, { note: E5, duration: 0.4 }, { note: D5, duration: 0.4 }, { note: C5, duration: 0.8 },
  { note: C5, duration: 0.3 }, { note: C5, duration: 0.3 }, { note: C5, duration: 0.3 }, { note: C5, duration: 0.3 },
  { note: C5, duration: 0.4 }, { note: D5, duration: 0.4 }, { note: E5, duration: 0.8 },
];

// Row Row Row Your Boat melody
const rowBoatMelody = [
  { note: C4, duration: 0.5 }, { note: C4, duration: 0.5 }, { note: C4, duration: 0.4 }, { note: D4, duration: 0.2 },
  { note: E4, duration: 0.5 },
  { note: E4, duration: 0.4 }, { note: D4, duration: 0.2 }, { note: E4, duration: 0.4 }, { note: F4, duration: 0.2 },
  { note: G4, duration: 0.8 },
  { note: C5, duration: 0.25 }, { note: C5, duration: 0.25 }, { note: C5, duration: 0.25 },
  { note: G4, duration: 0.25 }, { note: G4, duration: 0.25 }, { note: G4, duration: 0.25 },
  { note: E4, duration: 0.25 }, { note: E4, duration: 0.25 }, { note: E4, duration: 0.25 },
  { note: C4, duration: 0.25 }, { note: C4, duration: 0.25 }, { note: C4, duration: 0.25 },
  { note: G4, duration: 0.4 }, { note: F4, duration: 0.2 }, { note: E4, duration: 0.4 }, { note: D4, duration: 0.2 },
  { note: C4, duration: 0.8 },
];

const melodies: Record<string, typeof twinkleMelody> = {
  "Twinkle Twinkle": twinkleMelody,
  "Old MacDonald": oldMacdonaldMelody,
  "Wheels on Bus": wheelsMelody,
  "Row Your Boat": rowBoatMelody,
};

const nurseryRhymes = [
  { title: "Twinkle Twinkle", emoji: "⭐", color: "bg-success/30", lyrics: "Twinkle, twinkle, little star..." },
  { title: "Old MacDonald", emoji: "🐄", color: "bg-secondary/30", lyrics: "Old MacDonald had a farm, E-I-E-I-O!" },
  { title: "Wheels on Bus", emoji: "🚌", color: "bg-accent/30", lyrics: "The wheels on the bus go round and round!" },
  { title: "Row Your Boat", emoji: "🚣", color: "bg-calm/30", lyrics: "Row, row, row your boat..." },
];

const natureSounds = [
  { title: "Rain", emoji: "🌧️", color: "bg-calm/30" },
  { title: "Ocean Waves", emoji: "🌊", color: "bg-calm/40" },
  { title: "Birds", emoji: "🐦", color: "bg-secondary/30" },
  { title: "Forest", emoji: "🌲", color: "bg-secondary/40" },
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
  const [currentLyrics, setCurrentLyrics] = useState<string>("");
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

  const playMelody = useCallback(async (title: string, melody: typeof twinkleMelody, lyrics: string) => {
    const ctx = getAudioContext();
    isPlayingRef.current = true;
    setCurrentLyrics(lyrics);
    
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
      await new Promise(resolve => setTimeout(resolve, duration * 1000));
    }
    
    setCurrentNote(-1);
    setCurrentPlaying(null);
    setCurrentLyrics("");
    isPlayingRef.current = false;
  }, [getAudioContext]);

  // Nature sound generators
  const createNoise = useCallback((type: string) => {
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 10;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === "Rain") {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
        if (Math.random() > 0.9997) data[i] *= 3; // occasional drops
      }
    } else if (type === "Ocean Waves") {
      for (let i = 0; i < bufferSize; i++) {
        const wave = Math.sin(i / (ctx.sampleRate * 3)) * 0.5 + 0.5;
        data[i] = (Math.random() * 2 - 1) * wave * 0.4;
      }
    } else if (type === "Birds") {
      for (let i = 0; i < bufferSize; i++) {
        const chirp = Math.sin(i * 0.05) * Math.sin(i * 0.001);
        data[i] = chirp * 0.2 + (Math.random() * 0.05);
      }
    } else if (type === "Forest") {
      for (let i = 0; i < bufferSize; i++) {
        const wind = Math.sin(i / 1000) * 0.1;
        const rustle = (Math.random() - 0.5) * 0.15;
        data[i] = wind + rustle;
      }
    }

    return buffer;
  }, [getAudioContext]);

  const playNatureSound = useCallback((title: string) => {
    const ctx = getAudioContext();
    
    const buffer = createNoise(title);
    const source = ctx.createBufferSource();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    source.buffer = buffer;
    source.loop = true;
    
    filter.type = 'lowpass';
    filter.frequency.value = title === "Birds" ? 4000 : 1500;
    
    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1);
    
    source.start();
    
    noiseNodeRef.current = source;
    gainNodeRef.current = gainNode;
  }, [getAudioContext, createNoise]);

  const playAnimalSound = useCallback((animal: typeof animalSounds[0]) => {
    const ctx = getAudioContext();
    const currentTime = ctx.currentTime;
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Different sound characteristics per animal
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
      oscillator.frequency.setValueAtTime(200, currentTime + 0.2);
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
      oscillator.frequency.setValueAtTime(250, currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.2, currentTime);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.4);
    }
    
    oscillator.start(currentTime);
    oscillator.stop(currentTime + 1.5);
    
    // Also speak the sound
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
    setCurrentLyrics("");
    speechSynthesis.cancel();
    
    if (noiseNodeRef.current) {
      noiseNodeRef.current.stop();
      noiseNodeRef.current = null;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current = null;
    }
  }, []);

  const handleRhymeClick = async (rhyme: typeof nurseryRhymes[0]) => {
    if (currentPlaying === rhyme.title) {
      stopAllSounds();
    } else {
      stopAllSounds();
      setCurrentPlaying(rhyme.title);
      const melody = melodies[rhyme.title];
      if (melody) {
        await playMelody(rhyme.title, melody, rhyme.lyrics);
      }
    }
  };

  const handleNatureSoundClick = (title: string) => {
    if (currentPlaying === title) {
      stopAllSounds();
    } else {
      stopAllSounds();
      setCurrentPlaying(title);
      playNatureSound(title);
    }
  };

  const handleAnimalClick = (animal: typeof animalSounds[0]) => {
    stopAllSounds();
    playAnimalSound(animal);
  };

  // Cleanup on unmount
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

          {/* Nursery Rhymes */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🎶</span> Nursery Rhymes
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
                  <span className="text-xs bg-primary/20 px-2 py-1 rounded-full">🎵 Play Music</span>
                  {currentPlaying === rhyme.title ? (
                    <Square className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </button>
              ))}
            </div>
            
            {/* Musical Note Visualization */}
            {currentPlaying && melodies[currentPlaying] && (
              <div className="mt-6 p-6 bg-success/20 rounded-3xl">
                <p className="text-center font-bold text-lg mb-4">🎵 Now Playing: {currentPlaying} 🎵</p>
                <div className="flex justify-center gap-1 flex-wrap mb-4">
                  {melodies[currentPlaying].slice(0, 20).map((_, i) => (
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
                <p className="text-center text-lg text-muted-foreground">
                  {currentLyrics}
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
                  onClick={() => handleNatureSoundClick(sound.title)}
                  className={`
                    game-card ${sound.color}
                    ${currentPlaying === sound.title ? "ring-4 ring-calm animate-pulse-soft" : ""}
                  `}
                >
                  <span className="text-5xl animate-float">{sound.emoji}</span>
                  <span className="font-bold text-lg">{sound.title}</span>
                  {currentPlaying === sound.title ? (
                    <Square className="w-6 h-6" />
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                </button>
              ))}
            </div>
            
            {/* Nature sound playing indicator */}
            {currentPlaying && natureSounds.some(s => s.title === currentPlaying) && (
              <div className="mt-6 p-6 bg-calm/20 rounded-3xl text-center">
                <p className="font-bold text-lg mb-2">🎧 Playing: {currentPlaying}</p>
                <div className="flex justify-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 bg-calm rounded-full animate-pulse"
                      style={{ 
                        height: `${20 + Math.random() * 30}px`,
                        animationDelay: `${i * 0.2}s`
                      }}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mt-2">Relax and listen... 😌</p>
              </div>
            )}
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
                  className="game-card hover:animate-wiggle active:scale-95 transition-transform"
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
              <span>Tap any card to hear the sounds!</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MusicPage;
