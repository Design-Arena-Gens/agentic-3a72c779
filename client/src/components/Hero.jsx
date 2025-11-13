import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-forest via-moss to-earth px-6 py-16 shadow-card md:px-12">
      <div className="absolute inset-0 bg-grain-texture bg-[length:3px_3px] opacity-20" />
      <div className="relative flex flex-col gap-8 text-sand md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-sand/80">
            Holistic Nutrition Guide
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
            Discover Ancient Foods for Modern Health
          </h1>
          <p className="mt-4 text-lg text-sand/90">
            Personalized meal wisdom rooted in Ayurveda. Unlock sattvic balance,
            boost immunity, and align your diet with your unique dosha.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="rounded-full bg-sand px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest/10 hover:text-sand"
            >
              Start Your Journey
            </Link>
            <Link
              to="/remedies"
              className="rounded-full border border-sand px-6 py-3 text-sm font-semibold text-sand transition hover:bg-sand/10"
            >
              Explore Remedies
            </Link>
          </div>
        </div>
        <div className="relative h-64 w-full max-w-md overflow-hidden rounded-3xl border border-sand/40 bg-sand/10 backdrop-blur">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511688878353-3a2f5be94cd2?auto=format&fit=crop&w=900&q=60')] bg-cover bg-center opacity-70" />
          <div className="relative flex h-full flex-col justify-end bg-gradient-to-t from-forest/90 via-forest/40 to-transparent p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-sand/70">
              Remedy of the Day
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-sand">
              Turmeric Golden Milk
            </h2>
            <p className="mt-3 text-sm text-sand/90">
              Anti-inflammatory blend supporting digestion, deep sleep, and
              radiant skin.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
