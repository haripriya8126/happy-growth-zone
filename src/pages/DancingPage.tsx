import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Volume2, VolumeX, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface DanceStep {
  id: number;
  name: string;
  emoji: string;
  instruction: string;
  animation: string;
}

interface DanceRoutine {
  id: number;
  name: string;
  emoji: string;
  steps: DanceStep[];
  musicName: string;
}

const danceRoutines: DanceRoutine[] = [
  {
    id: 1,
    name: "Happy Clap Dance",
    emoji: "👏",
    musicName: "Happy Clapping Song",
    steps: [
      { id: 1, name: "Clap High", emoji: "👆", instruction: "Clap your hands up high!", animation: "animate-bounce" },
      { id: 2, name: "Clap Low", emoji: "👇", instruction: "Now clap them down low!", animation: "animate-bounce" },
      { id: 3, name: "Clap Left", emoji: "👈", instruction: "Clap to the left side!", animation: "animate-pulse" },
      { id: 4, name: "Clap Right", emoji: "👉", instruction: "Clap to the right side!", animation: "animate-pulse" },
      { id: 5, name: "Spin", emoji: "🔄", instruction: "Spin around slowly!", animation: "animate-spin" },
    ],
  },
  {
    id: 2,
    name: "Wiggle Dance",
    emoji: "🎵",
    musicName: "Wiggle Wiggle Song",
    steps: [
      { id: 1, name: "Shake Arms", emoji: "💪", instruction: "Shake your arms like a tree!", animation: "animate-pulse" },
      { id: 2, name: "Wiggle Hips", emoji: "🕺", instruction: "Wiggle your hips side to side!", animation: "animate-pulse" },
      { id: 3, name: "Stomp Feet", emoji: "👣", instruction: "Stomp your feet on the ground!", animation: "animate-bounce" },
      { id: 4, name: "Wave Hands", emoji: "👋", instruction: "Wave your hands in the air!", animation: "animate-float" },
    ],
  },
  {
    id: 3,
    name: "Animal Dance",
    emoji: "🦁",
    musicName: "Animal Parade",
    steps: [
      { id: 1, name: "Elephant Walk", emoji: "🐘", instruction: "Walk slowly like an elephant!", animation: "animate-bounce" },
      { id: 2, name: "Bunny Hop", emoji: "🐰", instruction: "Hop like a bunny!", animation: "animate-bounce" },
      { id: 3, name: "Bird Wings", emoji: "🐦", instruction: "Flap your arms like bird wings!", animation: "animate-float" },
      { id: 4, name: "Cat Stretch", emoji: "🐱", instruction: "Stretch like a sleepy cat!", animation: "animate-pulse" },
    ],
  },
];

const DancingPage = () => {
  const [currentRoutineIndex, setCurrentRoutineIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSlowMode, setIsSlowMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentRoutine = danceRoutines[currentRoutineIndex];
  const currentStep = currentRoutine.steps[currentStepIndex];
  const stepDuration = isSlowMode ? 6000 : 3000;

  useEffect(() => {
    if (isPlaying) {
      // Speak the instruction
      if ('speechSynthesis' in window && !isMuted) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentStep.instruction);
        utterance.rate = isSlowMode ? 0.6 : 0.8;
        speechSynthesis.speak(utterance);
      }

      // Progress animation
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + (100 / (stepDuration / 100));
        });
      }, 100);

      // Move to next step
      timerRef.current = setTimeout(() => {
        if (currentStepIndex < currentRoutine.steps.length - 1) {
          setCurrentStepIndex((prev) => prev + 1);
          setProgress(0);
        } else {
          setIsPlaying(false);
          setProgress(100);
        }
      }, stepDuration);

      return () => {
        clearInterval(progressInterval);
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [isPlaying, currentStepIndex, currentRoutine, isSlowMode, isMuted, currentStep.instruction, stepDuration]);

  const playPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      speechSynthesis.cancel();
    } else {
      setIsPlaying(true);
    }
  };

  const restart = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    setProgress(0);
    if (timerRef.current) clearTimeout(timerRef.current);
    speechSynthesis.cancel();
  };

  const nextRoutine = () => {
    restart();
    setCurrentRoutineIndex((prev) => (prev + 1) % danceRoutines.length);
  };

  const prevRoutine = () => {
    restart();
    setCurrentRoutineIndex((prev) => (prev - 1 + danceRoutines.length) % danceRoutines.length);
  };

  const nextStep = () => {
    if (currentStepIndex < currentRoutine.steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      setProgress(0);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      setProgress(0);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link to="/talent" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Talent Zone
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-joy via-primary to-secondary bg-clip-text text-transparent">
              💃 Dance Along! 🕺
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Follow the dance moves with our friendly assistant!
          </p>
        </div>

        {/* Routine Selector */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <Button onClick={prevRoutine} variant="outline" size="lg" className="rounded-full p-4">
            <ChevronLeft className="w-8 h-8" />
          </Button>
          <div className="text-center px-8 py-4 bg-card rounded-2xl shadow-soft">
            <span className="text-5xl block mb-2">{currentRoutine.emoji}</span>
            <span className="text-2xl font-bold text-foreground">{currentRoutine.name}</span>
          </div>
          <Button onClick={nextRoutine} variant="outline" size="lg" className="rounded-full p-4">
            <ChevronRight className="w-8 h-8" />
          </Button>
        </div>

        {/* Dance Area */}
        <Card className="mb-8 overflow-hidden border-4 border-joy/30">
          <CardContent className="p-8">
            {/* Dancing Character */}
            <div className="text-center mb-8">
              <div className={`text-[150px] ${currentStep.animation}`}>
                {currentStep.emoji}
              </div>
            </div>

            {/* Current Step */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-primary mb-4">
                {currentStep.name}
              </h2>
              <p className="text-2xl text-foreground bg-muted px-8 py-4 rounded-2xl inline-block">
                {currentStep.instruction}
              </p>
            </div>

            {/* Progress */}
            <div className="max-w-md mx-auto mb-8">
              <div className="flex justify-between text-lg text-muted-foreground mb-2">
                <span>Step {currentStepIndex + 1}</span>
                <span>of {currentRoutine.steps.length}</span>
              </div>
              <Progress value={progress} className="h-4 rounded-full" />
            </div>

            {/* Step indicators */}
            <div className="flex justify-center gap-3 mb-8">
              {currentRoutine.steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all ${
                    index === currentStepIndex
                      ? "bg-primary scale-125 shadow-lg"
                      : index < currentStepIndex
                      ? "bg-success/50"
                      : "bg-muted"
                  }`}
                >
                  {step.emoji}
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={prevStep}
                variant="outline"
                size="lg"
                className="text-xl px-6 py-6 rounded-2xl"
                disabled={currentStepIndex === 0}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <Button
                onClick={playPause}
                size="lg"
                className="btn-primary-large w-40"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-8 h-8 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-8 h-8 mr-2" />
                    Play
                  </>
                )}
              </Button>

              <Button
                onClick={restart}
                variant="outline"
                size="lg"
                className="text-xl px-6 py-6 rounded-2xl"
              >
                <RotateCcw className="w-8 h-8" />
              </Button>

              <Button
                onClick={nextStep}
                variant="outline"
                size="lg"
                className="text-xl px-6 py-6 rounded-2xl"
                disabled={currentStepIndex === currentRoutine.steps.length - 1}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            onClick={() => setIsSlowMode(!isSlowMode)}
            variant={isSlowMode ? "default" : "outline"}
            size="lg"
            className="text-xl px-8 py-6 rounded-2xl"
          >
            🐢 {isSlowMode ? "Slow Mode ON" : "Slow Mode"}
          </Button>
          <Button
            onClick={() => setIsMuted(!isMuted)}
            variant="outline"
            size="lg"
            className="text-xl px-8 py-6 rounded-2xl"
          >
            {isMuted ? <VolumeX className="w-6 h-6 mr-2" /> : <Volume2 className="w-6 h-6 mr-2" />}
            {isMuted ? "Sound Off" : "Sound On"}
          </Button>
        </div>

        {/* Encouragement */}
        {!isPlaying && currentStepIndex === currentRoutine.steps.length - 1 && progress === 100 && (
          <div className="mt-8 text-center">
            <div className="inline-block bg-success/20 px-8 py-6 rounded-3xl">
              <div className="text-6xl mb-4">🎉👏🌟</div>
              <h3 className="text-3xl font-extrabold text-success">Amazing Dance!</h3>
              <p className="text-xl text-muted-foreground mt-2">You did a wonderful job!</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DancingPage;
