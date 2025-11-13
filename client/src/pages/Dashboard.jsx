import { useEffect, useState } from "react";
import { fetchDashboardMetrics, logDailyStats } from "../api/health.js";
import { ChartCard } from "../components/ChartCard.jsx";
import { ErrorState } from "../components/ErrorState.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { StatCard } from "../components/StatCard.jsx";

const initialForm = {
  waterIntake: "",
  calories: "",
  sleepHours: "",
  weight: "",
};

export const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const loadMetrics = async () => {
    setLoading(true);
    try {
      const response = await fetchDashboardMetrics();
      setMetrics(response.data);
      setError(null);
    } catch (err) {
      setError("Unable to load dashboard metrics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMetrics();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await logDailyStats({
        waterIntake: Number(form.waterIntake),
        calories: Number(form.calories),
        sleepHours: Number(form.sleepHours),
        weight: Number(form.weight),
      });
      setIsModalOpen(false);
      setForm(initialForm);
      await loadMetrics();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to log your stats. Please review your entries."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState message="Balancing your doshas..." />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <div className="min-h-screen bg-sand px-4 py-10">
      <div className="mx-auto flex max-w-6xl gap-8">
        <aside className="hidden w-64 flex-shrink-0 flex-col gap-4 rounded-3xl border border-forest/10 bg-white/70 p-6 shadow-card lg:flex">
          <h2 className="font-display text-xl text-forest">My Rituals</h2>
          <nav className="flex flex-col gap-2">
            {[
              "Overview",
              "Daily Logs",
              "Nutrition",
              "Sleep",
              "Hydration",
              "Mindfulness",
            ].map((item) => (
              <button
                key={item}
                className="w-full rounded-2xl border border-forest/10 px-4 py-3 text-left text-sm font-semibold text-earth transition hover:bg-forest/10 hover:text-forest"
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl bg-gradient-to-br from-forest to-moss p-5 text-sand">
            <h3 className="font-display text-lg">Daily Mantra</h3>
            <p className="mt-3 text-sm text-sand/80">
              “Savor each bite, breathe between sips, gratitude kindles agni.”
            </p>
          </div>
        </aside>
        <main className="flex-1">
          <div className="flex flex-col gap-6 rounded-3xl border border-forest/10 bg-white/80 p-6 shadow-card">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-forest/50">
                  AnnapurnaAI Dashboard
                </p>
                <h2 className="font-display text-3xl text-forest">
                  Your Wellness Pulse
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="self-start rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-moss"
              >
                Add Today’s Stats
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Health Score"
                value={metrics?.healthScore ?? 72}
                unit="pts"
                trend={{ direction: "up", value: "+4 vs last week" }}
              />
              <StatCard
                title="Water Intake"
                value={metrics?.waterIntake ?? 2.5}
                unit="L"
                trend={{ direction: "up", value: "+0.3L" }}
              />
              <StatCard
                title="Calories"
                value={metrics?.calories ?? 1850}
                unit="kcal"
                trend={{ direction: "down", value: "-120" }}
              />
              <StatCard
                title="Sleep"
                value={metrics?.sleep ?? 7.2}
                unit="hrs"
                trend={{ direction: "up", value: "+0.5" }}
              />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <ChartCard
                title="Weight Trend"
                dataKey="weight"
                data={metrics?.weightHistory ?? []}
              />
              <ChartCard
                title="Calorie Trend"
                dataKey="calories"
                data={metrics?.calorieHistory ?? []}
              />
            </div>
            <section className="rounded-3xl border border-forest/10 bg-forest/5 p-6">
              <h3 className="font-display text-xl text-forest">
                Ayurvedic Guidance
              </h3>
              <p className="mt-3 text-sm text-earth/80">
                Focus on grounding breakfast bowls with soaked almonds, warm
                spiced oats, and herbal teas. Prioritize nasya oil rituals to
                balance vata and maintain deep sleep rhythms.
              </p>
            </section>
          </div>
        </main>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8 backdrop-blur">
          <div className="w-full max-w-lg rounded-3xl border border-forest/10 bg-sand p-8 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-forest">
                Log Today’s Rituals
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-forest/60 hover:text-forest"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-forest">
                Water Intake (L)
                <input
                  name="waterIntake"
                  type="number"
                  step="0.1"
                  value={form.waterIntake}
                  onChange={handleChange}
                  className="rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-forest">
                Calories
                <input
                  name="calories"
                  type="number"
                  value={form.calories}
                  onChange={handleChange}
                  className="rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-forest">
                Sleep Hours
                <input
                  name="sleepHours"
                  type="number"
                  step="0.1"
                  value={form.sleepHours}
                  onChange={handleChange}
                  className="rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-forest">
                Weight (kg)
                <input
                  name="weight"
                  type="number"
                  step="0.1"
                  value={form.weight}
                  onChange={handleChange}
                  className="rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
                />
              </label>
              <div className="md:col-span-2 mt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-earth transition hover:border-forest hover:text-forest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-forest/60"
                >
                  {saving ? "Saving..." : "Log Stats"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
