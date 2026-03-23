import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Smile, Frown, Meh, AlertTriangle, Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface BehaviorEntry {
  id: string;
  date: string;
  mood: string;
  activities: string;
  triggers: string;
  notes: string;
  timestamp: number;
}

const moods = [
  { label: "Happy", emoji: "😊", value: "happy", color: "bg-success/20 text-success border-success/30" },
  { label: "Calm", emoji: "😌", value: "calm", color: "bg-calm/20 text-calm border-calm/30" },
  { label: "Anxious", emoji: "😰", value: "anxious", color: "bg-joy/20 text-joy border-joy/30" },
  { label: "Upset", emoji: "😢", value: "upset", color: "bg-destructive/20 text-destructive border-destructive/30" },
];

const commonTriggers = ["Loud noise", "Change in routine", "Crowds", "Hunger", "Fatigue", "Transition", "Sensory input", "Social interaction"];
const commonActivities = ["Play time", "Outdoor walk", "Reading", "Music", "Art", "Eating", "Bath time", "School", "Therapy", "Rest"];

const BehaviorTrackerPage = () => {
  const [entries, setEntries] = useState<BehaviorEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], mood: "", activities: "", triggers: "", notes: "" });

  useEffect(() => {
    const saved = localStorage.getItem("mindbloom_entries");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const save = (updated: BehaviorEntry[]) => {
    setEntries(updated);
    localStorage.setItem("mindbloom_entries", JSON.stringify(updated));
  };

  const addEntry = () => {
    if (!form.mood) return;
    const entry: BehaviorEntry = { ...form, id: crypto.randomUUID(), timestamp: Date.now() };
    save([entry, ...entries]);
    setForm({ date: new Date().toISOString().split("T")[0], mood: "", activities: "", triggers: "", notes: "" });
    setShowForm(false);
  };

  const deleteEntry = (id: string) => save(entries.filter(e => e.id !== id));

  const toggleChip = (field: "activities" | "triggers", value: string) => {
    const current = form[field].split(",").map(s => s.trim()).filter(Boolean);
    const updated = current.includes(value) ? current.filter(v => v !== value) : [...current, value];
    setForm({ ...form, [field]: updated.join(", ") });
  };

  // Summary
  const moodCounts: Record<string, number> = {};
  const triggerCounts: Record<string, number> = {};
  entries.forEach(e => {
    moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
    e.triggers.split(",").map(t => t.trim()).filter(Boolean).forEach(t => {
      triggerCounts[t] = (triggerCounts[t] || 0) + 1;
    });
  });
  const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];
  const topTriggers = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground">Behavior Tracker</h1>
            <p className="text-muted-foreground mt-1">Log and understand your child's day</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="rounded-full">
            <Plus className="w-4 h-4 mr-2" /> New Entry
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-8 border-2 border-primary/20 animate-slide-up">
            <CardHeader><CardTitle className="text-lg">New Entry</CardTitle></CardHeader>
            <CardContent className="space-y-5">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Date</label>
                <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Mood *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {moods.map(m => (
                    <button
                      key={m.value}
                      onClick={() => setForm({ ...form, mood: m.value })}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                        form.mood === m.value ? m.color + " scale-105" : "border-border hover:border-muted-foreground/30"
                      }`}
                    >
                      <span className="text-2xl">{m.emoji}</span>
                      <span className="text-xs font-medium">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Activities</label>
                <div className="flex flex-wrap gap-2">
                  {commonActivities.map(a => (
                    <button
                      key={a}
                      onClick={() => toggleChip("activities", a)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        form.activities.includes(a) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Triggers</label>
                <div className="flex flex-wrap gap-2">
                  {commonTriggers.map(t => (
                    <button
                      key={t}
                      onClick={() => toggleChip("triggers", t)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        form.triggers.includes(t) ? "bg-accent text-accent-foreground border-accent" : "border-border hover:border-accent/40"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Notes</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm min-h-[80px] focus:ring-2 focus:ring-primary/40 focus:outline-none"
                  placeholder="Any observations about today..."
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={addEntry} className="flex-1 rounded-full">Save Entry</Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-full">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        {entries.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <Card className="border border-border">
              <CardContent className="p-5">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">Most Common Mood</h3>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{moods.find(m => m.value === topMood?.[0])?.emoji || "—"}</span>
                  <span className="font-bold text-foreground capitalize">{topMood?.[0] || "—"}</span>
                  <span className="text-sm text-muted-foreground">({topMood?.[1]} entries)</span>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-border">
              <CardContent className="p-5">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">Top Triggers</h3>
                {topTriggers.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {topTriggers.map(([t, c]) => (
                      <span key={t} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                        {t} ({c})
                      </span>
                    ))}
                  </div>
                ) : <p className="text-sm text-muted-foreground">No triggers recorded yet</p>}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Entries */}
        {entries.length === 0 && !showForm ? (
          <Card className="border-2 border-dashed border-border">
            <CardContent className="p-12 text-center">
              <Heart className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Start by adding your first entry</h3>
              <p className="text-sm text-muted-foreground mb-4">Track your child's day to discover patterns and insights</p>
              <Button onClick={() => setShowForm(true)} className="rounded-full">
                <Plus className="w-4 h-4 mr-2" /> Add First Entry
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">Recent Entries</h2>
            {entries.slice(0, 20).map(entry => (
              <Card key={entry.id} className="border border-border hover:shadow-sm transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xl">{moods.find(m => m.value === entry.mood)?.emoji}</span>
                      <div>
                        <span className="font-semibold capitalize text-foreground">{entry.mood}</span>
                        <span className="text-xs text-muted-foreground ml-2">{entry.date}</span>
                      </div>
                    </div>
                    <button onClick={() => deleteEntry(entry.id)} className="text-muted-foreground hover:text-destructive p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {entry.activities && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {entry.activities.split(",").map(a => a.trim()).filter(Boolean).map(a => (
                        <span key={a} className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">{a}</span>
                      ))}
                    </div>
                  )}
                  {entry.triggers && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {entry.triggers.split(",").map(t => t.trim()).filter(Boolean).map(t => (
                        <span key={t} className="bg-accent/10 text-accent text-xs px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>
                  )}
                  {entry.notes && <p className="text-sm text-muted-foreground mt-2">{entry.notes}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default BehaviorTrackerPage;
