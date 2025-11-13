export const Footer = () => {
  return (
    <footer className="border-t border-forest/10 bg-forest/5">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-earth md:flex-row md:items-center md:justify-between">
        <p className="font-display text-base text-forest">
          AnnapurnaAI — Nourish with Ancient Wisdom
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#about-ayurveda"
            className="transition hover:text-forest"
          >
            About Ayurveda
          </a>
          <a href="#featured-foods" className="transition hover:text-forest">
            Featured Foods
          </a>
          <a href="/chatbot" className="transition hover:text-forest">
            Ask Annapurna
          </a>
        </div>
        <p className="text-xs text-forest/70">
          © {new Date().getFullYear()} AnnapurnaAI. Rooted in स्वास्थ्यम्.
        </p>
      </div>
    </footer>
  );
};
