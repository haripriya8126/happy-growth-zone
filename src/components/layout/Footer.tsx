import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 text-lg text-muted-foreground">
          <span>Made with</span>
          <Heart className="w-5 h-5 text-accent fill-accent animate-pulse-soft" aria-hidden="true" />
          <span>for amazing kids</span>
        </div>
        <p className="mt-2 text-muted-foreground">
          🌱 MindBloom - A safe place to learn and grow
        </p>
      </div>
    </footer>
  );
};

export default Footer;
