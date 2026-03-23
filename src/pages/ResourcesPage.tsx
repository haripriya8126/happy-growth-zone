import { ArrowLeft, Heart, Lightbulb, Activity, BookOpen, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";

const tips = [
  {
    category: "Managing Stress",
    icon: Heart,
    color: "text-destructive",
    bg: "bg-destructive/10",
    items: [
      { title: "Take breaks often", text: "Step away for 5 minutes when feeling overwhelmed. You can't pour from an empty cup." },
      { title: "Practice deep breathing", text: "Try 4-7-8 breathing: inhale for 4 seconds, hold for 7, exhale for 8." },
      { title: "Connect with others", text: "Join a support group or talk to a friend who understands your journey." },
      { title: "Celebrate small wins", text: "Every bit of progress matters — acknowledge it." },
    ],
  },
  {
    category: "Handling Behaviors",
    icon: Activity,
    color: "text-primary",
    bg: "bg-primary/10",
    items: [
      { title: "Stay calm and consistent", text: "Children pick up on your energy. A calm response helps de-escalate." },
      { title: "Use visual schedules", text: "Pictures and timelines help children understand what comes next." },
      { title: "Offer choices, not commands", text: "\"Do you want the red cup or blue cup?\" empowers without overwhelming." },
      { title: "Identify triggers early", text: "Use the Behavior Tracker to spot patterns before meltdowns occur." },
    ],
  },
  {
    category: "Activity Ideas",
    icon: Star,
    color: "text-joy",
    bg: "bg-joy/10",
    items: [
      { title: "Sensory bins", text: "Fill a container with rice, beans, or water beads for calming tactile play." },
      { title: "Music and movement", text: "Simple songs with actions help with coordination and mood regulation." },
      { title: "Art and color", text: "Free-form painting with fingers or brushes encourages expression." },
      { title: "Nature walks", text: "Short outdoor walks provide sensory input and fresh air." },
    ],
  },
  {
    category: "Supportive Guidance",
    icon: Lightbulb,
    color: "text-accent",
    bg: "bg-accent/10",
    items: [
      { title: "Every child is unique", text: "What works for one child may not work for another — and that's okay." },
      { title: "Progress isn't linear", text: "There will be ups and downs. Focus on the overall trend, not single days." },
      { title: "Ask for help", text: "Seeking support is a sign of strength, not weakness." },
      { title: "You are enough", text: "The fact that you're here shows how much you care. That matters." },
    ],
  },
];

const ResourcesPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <h1 className="text-3xl font-extrabold text-foreground mb-2">Resources & Guidance</h1>
        <p className="text-muted-foreground mb-8">Friendly tips and ideas written with care for caregivers</p>

        <div className="space-y-8">
          {tips.map((section) => (
            <div key={section.category}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`rounded-lg p-2 ${section.bg}`}>
                  <section.icon className={`w-5 h-5 ${section.color}`} />
                </div>
                <h2 className="text-xl font-bold text-foreground">{section.category}</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {section.items.map((item, i) => (
                  <Card key={i} className="border border-border hover:shadow-sm transition-shadow">
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-foreground mb-1.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 bg-muted/50 rounded-xl p-5 border border-border text-center">
          <p className="text-xs text-muted-foreground">
            This content is for informational purposes only. MindBloom is a supportive tool and not a substitute for professional medical or psychological advice.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default ResourcesPage;
