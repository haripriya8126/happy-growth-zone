import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Trash2, Clock, Edit2, Check, X, GripVertical } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface RoutineItem {
  id: string;
  time: string;
  activity: string;
  icon: string;
}

const activityIcons = [
  { label: "Wake up", icon: "☀️" },
  { label: "Breakfast", icon: "🥣" },
  { label: "Brush teeth", icon: "🪥" },
  { label: "School", icon: "📚" },
  { label: "Play time", icon: "🎮" },
  { label: "Lunch", icon: "🍽️" },
  { label: "Nap", icon: "😴" },
  { label: "Outdoor", icon: "🌳" },
  { label: "Therapy", icon: "🧩" },
  { label: "Art", icon: "🎨" },
  { label: "Music", icon: "🎵" },
  { label: "Snack", icon: "🍎" },
  { label: "Bath", icon: "🛁" },
  { label: "Dinner", icon: "🍲" },
  { label: "Story time", icon: "📖" },
  { label: "Bedtime", icon: "🌙" },
];

const RoutineBuilderPage = () => {
  const [items, setItems] = useState<RoutineItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ time: "08:00", activity: "", icon: "☀️" });

  useEffect(() => {
    const saved = localStorage.getItem("mindbloom_routines");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  const save = (updated: RoutineItem[]) => {
    const sorted = [...updated].sort((a, b) => a.time.localeCompare(b.time));
    setItems(sorted);
    localStorage.setItem("mindbloom_routines", JSON.stringify(sorted));
  };

  const addItem = () => {
    if (!form.activity.trim()) return;
    if (editingId) {
      save(items.map(i => i.id === editingId ? { ...i, ...form } : i));
      setEditingId(null);
    } else {
      save([...items, { ...form, id: crypto.randomUUID() }]);
    }
    setForm({ time: "08:00", activity: "", icon: "☀️" });
    setShowForm(false);
  };

  const startEdit = (item: RoutineItem) => {
    setForm({ time: item.time, activity: item.activity, icon: item.icon });
    setEditingId(item.id);
    setShowForm(true);
  };

  const deleteItem = (id: string) => save(items.filter(i => i.id !== id));

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ time: "08:00", activity: "", icon: "☀️" });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground">Routine Builder</h1>
            <p className="text-muted-foreground mt-1">Build a visual daily schedule</p>
          </div>
          <Button onClick={() => { setShowForm(true); setEditingId(null); }} className="rounded-full">
            <Plus className="w-4 h-4 mr-2" /> Add Activity
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-8 border-2 border-primary/20 animate-slide-up">
            <CardHeader><CardTitle className="text-lg">{editingId ? "Edit" : "Add"} Activity</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Time</label>
                  <Input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Activity</label>
                  <Input
                    value={form.activity}
                    onChange={e => setForm({ ...form, activity: e.target.value })}
                    placeholder="e.g., Morning walk"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Icon</label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {activityIcons.map(ai => (
                    <button
                      key={ai.icon}
                      onClick={() => setForm({ ...form, icon: ai.icon, activity: form.activity || ai.label })}
                      className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all text-center ${
                        form.icon === ai.icon ? "border-primary bg-primary/10" : "border-border hover:border-primary/30"
                      }`}
                    >
                      <span className="text-xl">{ai.icon}</span>
                      <span className="text-[10px] text-muted-foreground leading-tight">{ai.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={addItem} className="flex-1 rounded-full">
                  <Check className="w-4 h-4 mr-2" /> {editingId ? "Update" : "Add"}
                </Button>
                <Button variant="outline" onClick={cancelForm} className="rounded-full">
                  <X className="w-4 h-4 mr-2" /> Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Timeline */}
        {items.length === 0 && !showForm ? (
          <Card className="border-2 border-dashed border-border">
            <CardContent className="p-12 text-center">
              <Clock className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Build your child's daily routine</h3>
              <p className="text-sm text-muted-foreground mb-4">A visual schedule helps bring structure and comfort</p>
              <Button onClick={() => setShowForm(true)} className="rounded-full">
                <Plus className="w-4 h-4 mr-2" /> Add First Activity
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-border" />

            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={item.id} className="relative flex items-center gap-4 animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                  {/* Timeline dot */}
                  <div className="w-[54px] shrink-0 flex flex-col items-center z-10">
                    <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
                  </div>

                  <Card className="flex-1 border border-border hover:shadow-sm transition-all group">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <p className="font-semibold text-foreground">{item.activity}</p>
                          <p className="text-xs text-muted-foreground">{item.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => startEdit(item)} className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default RoutineBuilderPage;
