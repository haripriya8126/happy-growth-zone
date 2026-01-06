import { Users, Heart, Lightbulb, BookOpen, Star, MessageCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";

const tips = [
  {
    icon: Heart,
    title: "Be Patient & Loving",
    description: "Every child learns at their own pace. Celebrate small wins and progress.",
    color: "bg-accent/20",
  },
  {
    icon: Lightbulb,
    title: "Keep It Simple",
    description: "Use short sentences, clear instructions, and lots of visuals.",
    color: "bg-success/20",
  },
  {
    icon: Star,
    title: "Praise Often",
    description: "Positive encouragement builds confidence. Say 'Great job!' frequently.",
    color: "bg-joy/20",
  },
  {
    icon: MessageCircle,
    title: "Repeat & Review",
    description: "Repetition helps learning stick. Review activities multiple times.",
    color: "bg-calm/20",
  },
];

const activities = [
  {
    title: "Sensory Play",
    items: ["Play with playdough", "Touch different textures", "Water play", "Sand activities"],
    emoji: "🎨",
  },
  {
    title: "Movement",
    items: ["Dance to music", "Simple stretching", "Walking together", "Balloon games"],
    emoji: "🏃",
  },
  {
    title: "Learning Games",
    items: ["Sorting by colors", "Matching shapes", "Simple puzzles", "Picture books"],
    emoji: "🧩",
  },
  {
    title: "Social Skills",
    items: ["Taking turns", "Sharing toys", "Saying please/thank you", "Eye contact practice"],
    emoji: "🤝",
  },
];

const resources = [
  { title: "Understanding Developmental Delays", emoji: "📖" },
  { title: "Creating a Sensory-Friendly Home", emoji: "🏠" },
  { title: "Communication Strategies", emoji: "💬" },
  { title: "Building Daily Routines", emoji: "📅" },
];

const ParentsPage = () => {
  return (
    <Layout>
      <div className="page-container">
        <div className="container mx-auto max-w-5xl">
          <h1 className="section-title flex items-center justify-center gap-3">
            <Users className="w-10 h-10 text-primary" />
            Parent & Teacher Corner 👨‍👩‍👧
          </h1>

          <p className="text-center text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Resources, tips, and guidance to support your child's learning journey at home and school.
          </p>

          {/* Tips Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Lightbulb className="w-7 h-7 text-success" />
              Helpful Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {tips.map((tip) => {
                const Icon = tip.icon;
                return (
                  <div
                    key={tip.title}
                    className={`bg-card rounded-3xl shadow-card p-6 flex gap-4 ${tip.color}`}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center shadow-sm">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
                      <p className="text-muted-foreground">{tip.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Activities Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Star className="w-7 h-7 text-accent" />
              Activity Ideas
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {activities.map((activity) => (
                <div
                  key={activity.title}
                  className="bg-card rounded-3xl shadow-card p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{activity.emoji}</span>
                    <h3 className="text-xl font-bold">{activity.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {activity.items.map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Resources Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="w-7 h-7 text-calm" />
              Resources
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {resources.map((resource) => (
                <button
                  key={resource.title}
                  className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-card hover:shadow-lg hover:scale-102 transition-all text-left"
                >
                  <span className="text-3xl">{resource.emoji}</span>
                  <span className="font-bold">{resource.title}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Encouragement Message */}
          <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl p-8 text-center">
            <p className="text-5xl mb-4">💪❤️</p>
            <h3 className="text-2xl font-bold mb-4">You're Doing Great!</h3>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Every moment you spend supporting your child matters. 
              You are their biggest advocate and their safe place. 
              Keep going – you're making a difference!
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ParentsPage;
