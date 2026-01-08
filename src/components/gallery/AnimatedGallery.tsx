import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import gallery images
import child1 from "@/assets/gallery/child-1.webp";
import child2 from "@/assets/gallery/child-2.jpg";
import child3 from "@/assets/gallery/child-3.jpg";

const galleryImages = [
  { id: 1, src: child1, alt: "Happy child waving", name: "Say Hello! 👋" },
  { id: 2, src: child2, alt: "Smiling baby with toys", name: "Play Time! 🎮" },
  { id: 3, src: child3, alt: "Children learning together", name: "Learning Friends! 📚" },
];

// Cartoon characters
const cartoonCharacters = [
  { id: 1, emoji: "🧒", name: "Little Explorer" },
  { id: 2, emoji: "👧", name: "Happy Helper" },
  { id: 3, emoji: "🐻", name: "Teddy Bear" },
  { id: 4, emoji: "🐰", name: "Bunny Friend" },
  { id: 5, emoji: "🦁", name: "Brave Lion" },
  { id: 6, emoji: "🐶", name: "Puppy Pal" },
];

type GalleryMode = "photos" | "cartoons";

const AnimatedGallery = () => {
  const [mode, setMode] = useState<GalleryMode>("photos");
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [currentCartoonIndex, setCurrentCartoonIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextItem = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (mode === "photos") {
        setCurrentPhotoIndex((prev) => (prev + 1) % galleryImages.length);
      } else {
        setCurrentCartoonIndex((prev) => (prev + 1) % cartoonCharacters.length);
      }
      setIsAnimating(false);
    }, 200);
  };

  const prevItem = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (mode === "photos") {
        setCurrentPhotoIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      } else {
        setCurrentCartoonIndex((prev) => (prev - 1 + cartoonCharacters.length) % cartoonCharacters.length);
      }
      setIsAnimating(false);
    }, 200);
  };

  const currentPhoto = galleryImages[currentPhotoIndex];
  const currentCartoon = cartoonCharacters[currentCartoonIndex];

  return (
    <div className="bg-card rounded-3xl shadow-card p-6 max-w-md mx-auto">
      {/* Mode Toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <Button
          onClick={() => setMode("photos")}
          variant={mode === "photos" ? "default" : "outline"}
          className="rounded-full px-6"
        >
          📸 Photos
        </Button>
        <Button
          onClick={() => setMode("cartoons")}
          variant={mode === "cartoons" ? "default" : "outline"}
          className="rounded-full px-6"
        >
          🎭 Characters
        </Button>
      </div>

      {/* Gallery Display */}
      <div className="relative">
        <div className={`transition-all duration-300 ${isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"}`}>
          {mode === "photos" ? (
            <div className="text-center">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="w-full h-64 object-cover rounded-2xl mb-4"
              />
              <p className="text-xl font-bold text-foreground">{currentPhoto.name}</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-[120px] leading-none mb-4 animate-float">
                {currentCartoon.emoji}
              </div>
              <p className="text-xl font-bold text-foreground">{currentCartoon.name}</p>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <Button
            onClick={prevItem}
            variant="outline"
            size="lg"
            className="rounded-full p-4"
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>
          <span className="text-lg text-muted-foreground px-4">
            {mode === "photos" 
              ? `${currentPhotoIndex + 1} / ${galleryImages.length}`
              : `${currentCartoonIndex + 1} / ${cartoonCharacters.length}`
            }
          </span>
          <Button
            onClick={nextItem}
            variant="outline"
            size="lg"
            className="rounded-full p-4"
          >
            <ChevronRight className="w-8 h-8" />
          </Button>
        </div>

        {/* Thumbnail Selector */}
        <div className="flex justify-center gap-2 mt-4 flex-wrap">
          {mode === "photos" ? (
            galleryImages.map((img, index) => (
              <button
                key={img.id}
                onClick={() => setCurrentPhotoIndex(index)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                  index === currentPhotoIndex ? "border-primary scale-110" : "border-transparent opacity-60"
                }`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              </button>
            ))
          ) : (
            cartoonCharacters.map((char, index) => (
              <button
                key={char.id}
                onClick={() => setCurrentCartoonIndex(index)}
                className={`w-14 h-14 rounded-xl text-3xl flex items-center justify-center bg-muted transition-all ${
                  index === currentCartoonIndex ? "ring-2 ring-primary scale-110" : "opacity-60"
                }`}
              >
                {char.emoji}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimatedGallery;
