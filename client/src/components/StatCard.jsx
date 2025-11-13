export const StatCard = ({ title, value, unit, trend }) => {
  return (
    <div className="rounded-3xl border border-forest/10 bg-sand p-6 shadow-card">
      <p className="text-sm uppercase tracking-[0.25em] text-forest/60">
        {title}
      </p>
      <div className="mt-4 flex items-baseline gap-2">
        <p className="font-display text-3xl text-forest">{value}</p>
        {unit && <span className="text-sm font-medium text-earth">{unit}</span>}
      </div>
      {trend && (
        <p
          className={`mt-3 text-sm font-medium ${
            trend.direction === "up" ? "text-forest" : "text-clay"
          }`}
        >
          {trend.direction === "up" ? "▲" : "▼"} {trend.value}
        </p>
      )}
    </div>
  );
};
