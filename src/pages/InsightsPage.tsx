import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, TrendingUp, AlertTriangle, Lightbulb, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface BehaviorEntry {
  id: string; date: string; mood: string; activities: string; triggers: string; notes: string; timestamp: number;
}

const moodEmoji: Record<string, string> = { happy: "😊", calm: "😌", anxious: "😰", upset: "😢" };
const CHART_COLORS = [
  "hsl(220, 65%, 60%)",   // primary
  "hsl(155, 40%, 55%)",   // secondary
  "hsl(260, 45%, 70%)",   // accent
  "hsl(25, 75%, 65%)",    // joy
];

const InsightsPage = () => {
  const [entries, setEntries] = useState<BehaviorEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("mindbloom_entries");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const moodData = useMemo(() => {
    const counts: Record<string, number> = {};
    entries.forEach(e => { counts[e.mood] = (counts[e.mood] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [entries]);

  const triggerData = useMemo(() => {
    const counts: Record<string, number> = {};
    entries.forEach(e => {
      e.triggers.split(",").map(t => t.trim()).filter(Boolean).forEach(t => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, value]) => ({ name, value }));
  }, [entries]);

  const activityData = useMemo(() => {
    const counts: Record<string, number> = {};
    entries.forEach(e => {
      e.activities.split(",").map(a => a.trim()).filter(Boolean).forEach(a => {
        counts[a] = (counts[a] || 0) + 1;
      });
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, value]) => ({ name, value }));
  }, [entries]);

  // Smart insights generation
  const insights = useMemo(() => {
    if (entries.length < 2) return [];
    const result: { text: string; emoji: string; type: string }[] = [];

    // Mood during activities
    const activityMoods: Record<string, Record<string, number>> = {};
    entries.forEach(e => {
      e.activities.split(",").map(a => a.trim()).filter(Boolean).forEach(a => {
        if (!activityMoods[a]) activityMoods[a] = {};
        activityMoods[a][e.mood] = (activityMoods[a][e.mood] || 0) + 1;
      });
    });

    Object.entries(activityMoods).forEach(([activity, moods]) => {
      const total = Object.values(moods).reduce((s, v) => s + v, 0);
      if (total >= 2 && moods.happy && moods.happy / total > 0.5) {
        result.push({ text: `${activity} is often associated with a happy mood`, emoji: "📈", type: "positive" });
      }
    });

    // Time-based patterns
    const topMood = moodData.sort((a, b) => b.value - a.value)[0];
    if (topMood) {
      result.push({ text: `${topMood.name} is the most frequently recorded mood`, emoji: moodEmoji[topMood.name] || "📊", type: "info" });
    }

    // Trigger patterns
    if (triggerData.length > 0) {
      result.push({ text: `"${triggerData[0].name}" appears as a common trigger`, emoji: "🔊", type: "warning" });
    }

    // Structured routine insight
    const routines = localStorage.getItem("mindbloom_routines");
    if (routines && JSON.parse(routines).length > 3) {
      const calmHappy = entries.filter(e => e.mood === "happy" || e.mood === "calm").length;
      if (calmHappy / entries.length > 0.5) {
        result.push({ text: "Better mood observed during structured routines", emoji: "📋", type: "positive" });
      }
    }

    if (result.length === 0) {
      result.push({ text: "Keep logging entries to discover meaningful patterns", emoji: "🌱", type: "info" });
    }

    return result;
  }, [entries, moodData, triggerData]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <h1 className="text-3xl font-extrabold text-foreground mb-2">Insights Dashboard</h1>
        <p className="text-muted-foreground mb-8">Gentle observations from your tracking data</p>

        {entries.length === 0 ? (
          <Card className="border-2 border-dashed border-border">
            <CardContent className="p-12 text-center">
              <BarChart3 className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">No data yet</h3>
              <p className="text-sm text-muted-foreground mb-4">Start logging entries in the Behavior Tracker to see insights here</p>
              <Link to="/tracker" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                Go to Tracker
              </Link>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Smart Insights */}
            <div className="mb-8">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent" /> Smart Insights
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {insights.map((insight, i) => (
                  <Card key={i} className={`border ${
                    insight.type === "positive" ? "border-success/30 bg-success/5" :
                    insight.type === "warning" ? "border-joy/30 bg-joy/5" :
                    "border-border"
                  }`}>
                    <CardContent className="p-4 flex items-start gap-3">
                      <span className="text-xl shrink-0">{insight.emoji}</span>
                      <p className="text-sm text-foreground font-medium">{insight.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Mood Distribution */}
              <Card className="border border-border">
                <CardHeader><CardTitle className="text-base">Mood Distribution</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={moodData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, percent }) => `${moodEmoji[name] || ""} ${(percent * 100).toFixed(0)}%`}>
                        {moodData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Top Triggers */}
              {triggerData.length > 0 && (
                <Card className="border border-border">
                  <CardHeader><CardTitle className="text-base">Common Triggers</CardTitle></CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={triggerData} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="hsl(260, 45%, 70%)" radius={[0, 6, 6, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Activities Chart */}
            {activityData.length > 0 && (
              <Card className="border border-border mb-8">
                <CardHeader><CardTitle className="text-base">Most Frequent Activities</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={activityData}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis hide />
                      <Tooltip />
                      <Bar dataKey="value" fill="hsl(155, 40%, 55%)" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}

            {/* Disclaimer */}
            <div className="bg-accent/10 rounded-xl p-4 border border-accent/20 text-center">
              <p className="text-xs text-muted-foreground">
                These insights are observations based on your entries, not medical assessments. Always consult professionals for clinical guidance.
              </p>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default InsightsPage;
