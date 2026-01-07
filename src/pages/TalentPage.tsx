import { Link } from "react-router-dom";
import { Mic, Music2, Palette } from "lucide-react";
import Layout from "@/components/layout/Layout";
import NavigationCard from "@/components/home/NavigationCard";

const TalentPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-primary via-joy to-secondary bg-clip-text text-transparent">
              🌟 Talent Zone 🌟
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover your amazing talents! Sing, dance, and create beautiful art!
          </p>
        </div>

        {/* Talent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <NavigationCard
            to="/talent/singing"
            icon={Mic}
            emoji="🎤"
            title="Singing"
            description="Learn words with your voice!"
            gradientClass="card-gradient-primary"
            delay={100}
          />
          <NavigationCard
            to="/talent/dancing"
            icon={Music2}
            emoji="💃"
            title="Dancing"
            description="Fun dance moves to learn!"
            gradientClass="card-gradient-joy"
            delay={200}
          />
          <NavigationCard
            to="/talent/painting"
            icon={Palette}
            emoji="🎨"
            title="Painting"
            description="Draw and create art!"
            gradientClass="card-gradient-calm"
            delay={300}
          />
        </div>

        {/* Encouragement */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-card rounded-full px-8 py-4 shadow-soft">
            <span className="text-4xl">✨</span>
            <span className="text-xl font-semibold text-foreground">
              Every child is talented in their own special way!
            </span>
            <span className="text-4xl">✨</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TalentPage;
