import { useState, useRef, useEffect } from "react";
import { Paintbrush, Eraser, Trash2, ChevronLeft, ChevronRight, Download, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ReferenceImage {
  id: number;
  name: string;
  emoji: string;
}

const referenceImages: ReferenceImage[] = [
  { id: 1, name: "Sun", emoji: "☀️" },
  { id: 2, name: "Flower", emoji: "🌸" },
  { id: 3, name: "House", emoji: "🏠" },
  { id: 4, name: "Tree", emoji: "🌳" },
  { id: 5, name: "Cat", emoji: "🐱" },
  { id: 6, name: "Dog", emoji: "🐶" },
  { id: 7, name: "Heart", emoji: "❤️" },
  { id: 8, name: "Star", emoji: "⭐" },
  { id: 9, name: "Rainbow", emoji: "🌈" },
  { id: 10, name: "Butterfly", emoji: "🦋" },
];

const colors = [
  { name: "Red", value: "#EF4444" },
  { name: "Orange", value: "#F97316" },
  { name: "Yellow", value: "#EAB308" },
  { name: "Green", value: "#22C55E" },
  { name: "Blue", value: "#3B82F6" },
  { name: "Purple", value: "#A855F7" },
  { name: "Pink", value: "#EC4899" },
  { name: "Brown", value: "#92400E" },
  { name: "Black", value: "#1F2937" },
  { name: "White", value: "#FFFFFF" },
];

const brushSizes = [
  { name: "Small", size: 8 },
  { name: "Medium", size: 16 },
  { name: "Big", size: 32 },
];

const PaintingPage = () => {
  const [currentRefIndex, setCurrentRefIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [brushSize, setBrushSize] = useState(16);
  const [isErasing, setIsErasing] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  const currentRef = referenceImages[currentRefIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size
    const container = canvas.parentElement;
    if (container) {
      canvas.width = container.clientWidth;
      canvas.height = 400;
    }

    const context = canvas.getContext('2d');
    if (context) {
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.strokeStyle = selectedColor;
      context.lineWidth = brushSize;
      contextRef.current = context;

      // Fill with white background
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = isErasing ? '#FFFFFF' : selectedColor;
      contextRef.current.lineWidth = brushSize;
    }
  }, [selectedColor, brushSize, isErasing]);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCoordinates(e);
    if (!coords || !contextRef.current) return;

    contextRef.current.beginPath();
    contextRef.current.moveTo(coords.x, coords.y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !contextRef.current) return;
    
    const coords = getCoordinates(e);
    if (!coords) return;

    contextRef.current.lineTo(coords.x, coords.y);
    contextRef.current.stroke();
  };

  const stopDrawing = () => {
    if (contextRef.current) {
      contextRef.current.closePath();
    }
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);
  };

  const celebrate = () => {
    setShowCelebration(true);
    // Speak encouragement
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance("Wow! Beautiful artwork! You are so creative!");
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
    setTimeout(() => setShowCelebration(false), 4000);
  };

  const nextRef = () => {
    setCurrentRefIndex((prev) => (prev + 1) % referenceImages.length);
  };

  const prevRef = () => {
    setCurrentRefIndex((prev) => (prev - 1 + referenceImages.length) % referenceImages.length);
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = `mindbloom-art-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/talent" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Talent Zone
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-primary via-calm to-secondary bg-clip-text text-transparent">
              🎨 Painting Fun! 🖌️
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Look at the picture and try to draw it! Have fun creating!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Reference Image */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-center mb-4">Look at this:</h2>
              
              <div className="flex items-center justify-center gap-4 mb-4">
                <Button onClick={prevRef} variant="outline" size="lg" className="rounded-full p-4">
                  <ChevronLeft className="w-6 h-6" />
                </Button>
                <div className="text-center">
                  <div className="text-[120px] leading-none">{currentRef.emoji}</div>
                  <p className="text-2xl font-bold text-foreground mt-4">{currentRef.name}</p>
                </div>
                <Button onClick={nextRef} variant="outline" size="lg" className="rounded-full p-4">
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>

              <p className="text-center text-muted-foreground">
                Choose a picture to draw!
              </p>
            </CardContent>
          </Card>

          {/* Canvas */}
          <Card className="overflow-hidden">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-center mb-4">Draw here:</h2>
              
              <div className="border-4 border-dashed border-primary/30 rounded-2xl overflow-hidden bg-white">
                <canvas
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full touch-none cursor-crosshair"
                  style={{ touchAction: 'none' }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tools */}
        <Card className="mt-8 max-w-6xl mx-auto">
          <CardContent className="p-6">
            {/* Colors */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-4 text-center">🎨 Colors</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => {
                      setSelectedColor(color.value);
                      setIsErasing(false);
                    }}
                    className={`w-14 h-14 rounded-full border-4 transition-all hover:scale-110 ${
                      selectedColor === color.value && !isErasing
                        ? 'border-foreground scale-110 ring-4 ring-primary/50'
                        : 'border-muted'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Brush Sizes */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-4 text-center">🖌️ Brush Size</h3>
              <div className="flex justify-center gap-4">
                {brushSizes.map((brush) => (
                  <Button
                    key={brush.size}
                    onClick={() => setBrushSize(brush.size)}
                    variant={brushSize === brush.size ? "default" : "outline"}
                    size="lg"
                    className="text-lg px-6 py-4 rounded-2xl"
                  >
                    <div
                      className="rounded-full bg-foreground mr-2"
                      style={{ width: brush.size, height: brush.size }}
                    />
                    {brush.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={() => setIsErasing(!isErasing)}
                variant={isErasing ? "default" : "outline"}
                size="lg"
                className="text-xl px-8 py-6 rounded-2xl"
              >
                <Eraser className="w-7 h-7 mr-2" />
                Eraser
              </Button>
              <Button
                onClick={clearCanvas}
                variant="outline"
                size="lg"
                className="text-xl px-8 py-6 rounded-2xl"
              >
                <Trash2 className="w-7 h-7 mr-2" />
                Clear All
              </Button>
              <Button
                onClick={celebrate}
                size="lg"
                className="btn-primary-large"
              >
                ✨ I'm Done! ✨
              </Button>
              <Button
                onClick={downloadDrawing}
                variant="outline"
                size="lg"
                className="text-xl px-8 py-6 rounded-2xl"
              >
                <Download className="w-7 h-7 mr-2" />
                Save Art
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Celebration */}
        {showCelebration && (
          <div className="fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-50">
            <div className="text-center animate-pop-in">
              <div className="text-[150px] animate-bounce">🎉</div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
                Beautiful Artwork!
              </h2>
              <p className="text-2xl text-muted-foreground">
                You are so creative! ⭐
              </p>
              <div className="flex justify-center gap-4 mt-6">
                <span className="text-6xl animate-bounce" style={{ animationDelay: '0ms' }}>⭐</span>
                <span className="text-6xl animate-bounce" style={{ animationDelay: '100ms' }}>🌟</span>
                <span className="text-6xl animate-bounce" style={{ animationDelay: '200ms' }}>✨</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PaintingPage;
