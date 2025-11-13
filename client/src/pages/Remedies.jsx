import { useEffect, useState } from "react";
import {
  fetchDiseaseRecommendations,
  fetchFeaturedFoods,
} from "../api/foods.js";
import { ErrorState } from "../components/ErrorState.jsx";
import { FormField } from "../components/FormField.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { DISEASE_OPTIONS } from "../data/diseases.js";

export const Remedies = () => {
  const [disease, setDisease] = useState("");
  const [foods, setFoods] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const res = await fetchFeaturedFoods();
        setFoods(res.data);
      } catch (err) {
        setError("Unable to load base recommendations.");
      }
    };
    loadFoods();
  }, []);

  const handleDiseaseChange = async (event) => {
    const value = event.target.value;
    setDisease(value);
    if (!value) {
      setRecommendations([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetchDiseaseRecommendations(value);
      setRecommendations(response.data.recommendations);
    } catch (err) {
      setError("Unable to fetch targeted remedies right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <header className="rounded-3xl border border-forest/10 bg-white/80 p-8 shadow-card">
          <p className="text-xs uppercase tracking-[0.3em] text-forest/50">
            Ayurvedic Remedies
          </p>
          <h1 className="mt-3 font-display text-3xl text-forest">
            Disease-Specific Food Recommendations
          </h1>
          <p className="mt-2 text-sm text-earth/80">
            Select a condition to uncover herbal preparations, spices, and
            nutrient-dense meals revered across Ayurvedic scripts.
          </p>
          <div className="mt-6 max-w-md">
            <FormField
              label="Choose a condition"
              name="disease"
              type="select"
              value={disease}
              onChange={handleDiseaseChange}
              options={DISEASE_OPTIONS}
            />
          </div>
        </header>
        {loading && (
          <LoadingState message="Steeping powerful remedies..." />
        )}
        {error && <ErrorState message={error} />}
        {!loading && !error && disease && (
          <section className="rounded-3xl border border-forest/10 bg-white/80 p-8 shadow-card">
            <h2 className="font-display text-2xl text-forest">
              Curated Remedies
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {recommendations.map((item) => (
                <article
                  key={item.name}
                  className="rounded-3xl border border-forest/10 bg-forest/5 p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-xl text-forest">
                        {item.name}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.25em] text-forest/50">
                        {item.type}
                      </p>
                    </div>
                    <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
                      {item.doshaSupport.join(" • ")}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-earth/90">
                    {item.description}
                  </p>
                  <div className="mt-4 space-y-2 text-sm text-earth/80">
                    <p>
                      <strong className="text-forest">When:</strong>{" "}
                      {item.when}
                    </p>
                    <p>
                      <strong className="text-forest">Pair with:</strong>{" "}
                      {item.pairings.join(", ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="rounded-3xl border border-forest/10 bg-forest/5 p-8 shadow-card">
          <h2 className="font-display text-2xl text-forest">
            Evergreen Nourishment Staples
          </h2>
          <p className="mt-2 text-sm text-earth/80">
            Keep these sattvic staples rotating through your kitchen shelves.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {foods.slice(0, 6).map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-forest/10 bg-white/70 p-5"
              >
                <h3 className="font-display text-xl text-forest">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-earth/80">{item.benefits}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-forest">
                  {item.nutrients?.map((nutrient) => (
                    <span
                      key={nutrient}
                      className="rounded-full bg-forest/10 px-3 py-1"
                    >
                      {nutrient}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
