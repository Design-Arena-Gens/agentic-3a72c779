import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchFeaturedFoods,
  fetchRemedyOfTheDay,
} from "../api/foods.js";
import { ErrorState } from "../components/ErrorState.jsx";
import { Footer } from "../components/Footer.jsx";
import { Hero } from "../components/Hero.jsx";
import { LoadingState } from "../components/LoadingState.jsx";

export const Home = () => {
  const [foods, setFoods] = useState([]);
  const [remedy, setRemedy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [foodsRes, remedyRes] = await Promise.all([
          fetchFeaturedFoods(),
          fetchRemedyOfTheDay(),
        ]);
        setFoods(foodsRes.data);
        setRemedy(remedyRes.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="bg-sand text-earth">
      <Hero />
      <main className="mx-auto mt-12 flex max-w-6xl flex-col gap-12 px-4">
        <section id="featured-foods" className="scroll-mt-16">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-forest">
              Featured Ayurvedic Foods
            </h2>
            <Link
              to="/remedies"
              className="text-sm font-semibold text-forest hover:underline"
            >
              View All
            </Link>
          </div>
          {loading ? (
            <LoadingState message="Crafting your sattvic picks..." />
          ) : error ? (
            <ErrorState message="Unable to load foods right now." />
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {foods.map((food) => (
                <article
                  key={food._id || food.slug}
                  className="group flex flex-col rounded-3xl border border-forest/10 bg-white/70 p-5 shadow-card transition hover:-translate-y-1 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl text-forest">
                        {food.name}
                      </h3>
                      <p className="text-xs uppercase tracking-widest text-forest/40">
                        {food.dosha}
                      </p>
                    </div>
                    <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
                      {food.category}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-earth/90">
                    {food.benefits}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-forest">
                    {food.nutrients?.map((nutrient) => (
                      <span
                        key={nutrient}
                        className="rounded-full bg-forest/10 px-3 py-1"
                      >
                        {nutrient}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <section
          id="remedy-of-the-day"
          className="rounded-3xl border border-forest/10 bg-gradient-to-r from-sand to-forest/10 p-10 shadow-card"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-forest/50">
                Remedy of the Day
              </p>
              <h3 className="mt-3 font-display text-3xl text-forest">
                {remedy?.name ?? "Sacred Spice Blend"}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-earth/90">
                {remedy?.description ??
                  "Mindfully curated tonic supporting digestion, clarity, and harmonious sleep. Sip warm, give thanks, and breathe deeply."}
              </p>
            </div>
            <div className="rounded-3xl border border-forest/10 bg-white/70 p-6">
              <h4 className="font-semibold text-forest">Preparation</h4>
              <ul className="mt-4 space-y-2 text-sm text-earth/90">
                {(remedy?.steps ?? []).map((step) => (
                  <li key={step}>• {step}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section
          id="about-ayurveda"
          className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]"
        >
          <div className="rounded-3xl border border-forest/10 bg-white/70 p-8 shadow-card">
            <h3 className="font-display text-2xl text-forest">
              What is Ayurveda?
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-earth/90">
              Ayurveda is the knowledge of life — a timeless Indian science that
              balances mind, body, and spirit through personalized nutrition,
              daily rituals, and herbal remedies. AnnapurnaAI blends this
              ancient wisdom with modern insights to curate food journeys that
              honor your dosha and lifestyle.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Dosha Harmony",
                  description:
                    "Align your Vata, Pitta, Kapha energies with targeted meals and mindful routines.",
                },
                {
                  title: "Seasonal Intelligence",
                  description:
                    "Adopt ritucharya-inspired menus that sync with seasonal rhythms.",
                },
                {
                  title: "Holistic Coaching",
                  description:
                    "Track water, sleep, and nutrition to cultivate true Ojas — your vital essence.",
                },
                {
                  title: "Plant-forward Rituals",
                  description:
                    "Rediscover herbs, spices, and grains revered for centuries across Bharat.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-forest/10 bg-forest/5 p-5"
                >
                  <h4 className="font-semibold text-forest">{item.title}</h4>
                  <p className="mt-2 text-sm text-earth/80">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <aside className="flex flex-col gap-4 rounded-3xl border border-forest/10 bg-forest/5 p-8 shadow-card">
            <h4 className="font-display text-xl text-forest">
              Community Mantras
            </h4>
            {[
              "“Food cooked with mindfulness becomes medicine.”",
              "“Sip warm water infused with cumin to stoke agni.”",
              "“Honor circadian rhythms to wake with sattva.”",
            ].map((quote) => (
              <blockquote
                key={quote}
                className="rounded-2xl border border-forest/10 bg-white/70 p-4 text-sm italic text-earth/90"
              >
                {quote}
              </blockquote>
            ))}
          </aside>
        </section>
      </main>
      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
};
