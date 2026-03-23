import { Link } from "react-router-dom";
import { Activity, Calendar, BarChart3, BookOpen, Shield, Heart, ArrowRight, Users, Sparkles } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Activity,
    title: "Behavior Tracker",
    description: "Log moods, activities, triggers and notes. See patterns over time.",
    to: "/tracker",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Calendar,
    title: "Routine Builder",
    description: "Create visual daily schedules that bring structure and comfort.",
    to: "/routines",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: BarChart3,
    title: "Smart Insights",
    description: "Understand patterns with simple charts and supportive observations.",
    to: "/insights",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: BookOpen,
    title: "Resources",
    description: "Tips, activities, and guidance written with care for caregivers.",
    to: "/resources",
    color: "text-joy",
    bg: "bg-joy/10",
  },
];

const trustPoints = [
  { icon: Shield, text: "Privacy First — Your data never leaves your device" },
  { icon: Heart, text: "Built with empathy for every family" },
  { icon: Users, text: "Designed for parents, caregivers & teachers" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-1.5 mb-6 shadow-sm border border-border text-sm animate-slide-up">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">A supportive tool for caregivers</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-5 leading-tight animate-slide-up" style={{ animationDelay: "100ms" }}>
              Supporting Every Child's Growth,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                One Step at a Time
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: "200ms" }}>
              A smart and simple platform for caregivers to track behavior, build routines, and understand children with developmental needs.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 animate-slide-up" style={{ animationDelay: "300ms" }}>
              <Button asChild size="lg" className="rounded-full px-8 text-base shadow-sm">
                <Link to="/tracker">
                  <Activity className="w-5 h-5 mr-2" />
                  Start Tracking
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-base">
                <Link to="#features">
                  Explore Features
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            {/* Trust lines */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up" style={{ animationDelay: "400ms" }}>
              <p className="text-muted-foreground text-sm italic">"You're not alone"</p>
              <span className="hidden sm:inline text-border">•</span>
              <p className="text-muted-foreground text-sm italic">"Every small step matters"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="section-title">
            Everything You Need <span className="text-primary">🌿</span>
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
            Simple, thoughtful tools designed to help you support your child's development journey.
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <Link key={f.to} to={f.to} className="group">
                <Card className="h-full border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300 group-hover:scale-[1.02]">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className={`rounded-xl p-3 ${f.bg} shrink-0`}>
                      <f.icon className={`w-6 h-6 ${f.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{f.title}</h3>
                      <p className="text-sm text-muted-foreground">{f.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Insights Highlight */}
      <section className="py-16 px-4 bg-muted/40">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="section-title">
            Smart Insights That Help <span className="text-accent">✨</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            MindBloom gently analyzes your entries and surfaces helpful observations — no jargon, no judgment.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { text: "Better mood observed during structured routines", emoji: "📈" },
              { text: "Evenings show more anxious patterns", emoji: "🌙" },
              { text: "Noise appears as a common trigger", emoji: "🔊" },
            ].map((insight, i) => (
              <Card key={i} className="border border-border">
                <CardContent className="p-5 text-center">
                  <div className="text-3xl mb-3">{insight.emoji}</div>
                  <p className="text-sm text-foreground font-medium">{insight.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="section-title">Built on Trust <span className="text-secondary">🛡️</span></h2>
          <div className="space-y-4">
            {trustPoints.map((tp, i) => (
              <div key={i} className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-secondary/10 rounded-lg p-2.5">
                  <tp.icon className="w-5 h-5 text-secondary" />
                </div>
                <p className="text-foreground font-medium">{tp.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-accent/10 rounded-xl p-5 border border-accent/20 text-center">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Disclaimer:</strong> MindBloom is a supportive tool and not a substitute for professional medical or psychological advice.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
