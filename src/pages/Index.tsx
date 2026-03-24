import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Gamepad2, BookOpen, Smile, Music, Users, Star, Brain, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import NavigationCard from "@/components/home/NavigationCard";
import heroChild1 from "@/assets/hero-child-1.webp";
import heroChild2 from "@/assets/hero-child-2.jpg";
import heroChild3 from "@/assets/hero-child-3.jpg";

const heroImages = [heroChild1, heroChild2, heroChild3];

const Index = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Welcome Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 mb-6 shadow-soft animate-slide-up">
                <span className="text-2xl">🌱</span>
                <span className="font-semibold text-primary">Welcome to MindBloom</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <span className="bg-gradient-to-r from-primary via-calm to-secondary bg-clip-text text-transparent">
                  Learn, Play & Grow
                </span>
                <br />
                <span className="text-foreground">Together! 🌈</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: '200ms' }}>
                A safe and joyful place where every child can explore, learn, and bloom at their own pace.
              </p>
              
              <Link
                to="/play"
                className="btn-primary-large inline-flex items-center gap-3 animate-slide-up"
                style={{ animationDelay: '300ms' }}
              >
                <Gamepad2 className="w-7 h-7" />
                Start Playing!
              </Link>
            </div>
            
            {/* Hero Image Carousel */}
            <div className="flex-1 relative">
              <div className="relative">
                <img
                  src={heroImages[currentImageIndex]}
                  alt="Happy children learning together"
                  className="w-full max-w-lg mx-auto rounded-3xl shadow-card object-cover aspect-[4/3] transition-opacity duration-500"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-card transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-7 h-7 text-foreground" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-card transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-7 h-7 text-foreground" />
                </button>
                
                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === currentImageIndex
                          ? "bg-primary w-6"
                          : "bg-card/80"
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="section-title">
            What would you like to do? ✨
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <NavigationCard
              to="/play"
              icon={Gamepad2}
              emoji="🎮"
              title="Play & Learn"
              description="Fun games to help you learn!"
              gradientClass="card-gradient-primary"
              delay={100}
            />
            <NavigationCard
              to="/learn"
              icon={BookOpen}
              emoji="📚"
              title="Learning Zone"
              description="Letters, numbers & more!"
              gradientClass="card-gradient-success"
              delay={200}
            />
            <NavigationCard
              to="/emotions"
              icon={Smile}
              emoji="😊"
              title="Feelings"
              description="How are you feeling today?"
              gradientClass="card-gradient-joy"
              delay={300}
            />
            <NavigationCard
              to="/mood"
              icon={Heart}
              emoji="💛"
              title="Mood Tracker"
              description="Track how you feel!"
              gradientClass="card-gradient-calm"
              delay={350}
            />
            <NavigationCard
              to="/music"
              icon={Music}
              emoji="🎵"
              title="Music & Sounds"
              description="Relax with calming music!"
              gradientClass="card-gradient-calm"
              delay={400}
            />
            <NavigationCard
              to="/talent"
              icon={Star}
              emoji="🌟"
              title="Talent Zone"
              description="Sing, dance & paint!"
              gradientClass="card-gradient-success"
              delay={500}
            />
            <NavigationCard
              to="/recognition"
              icon={Brain}
              emoji="🧠"
              title="Recognition"
              description="Learn to recognize things!"
              gradientClass="card-gradient-primary"
              delay={600}
            />
            <NavigationCard
              to="/parents"
              icon={Users}
              emoji="👨‍👩‍👧"
              title="For Parents"
              description="Tips & resources"
              gradientClass="bg-muted"
              delay={700}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="section-title">
            Why MindBloom? 🌻
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up" style={{ animationDelay: '100ms' }}>
              <div className="text-6xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-2">Safe & Calm</h3>
              <p className="text-muted-foreground">No ads, no pop-ups. Just a peaceful learning space.</p>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">Easy to Use</h3>
              <p className="text-muted-foreground">Large buttons and simple words for everyone.</p>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '300ms' }}>
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Earn Stars!</h3>
              <p className="text-muted-foreground">Complete activities and collect stars as you learn!</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
