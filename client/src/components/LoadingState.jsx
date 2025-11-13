export const LoadingState = ({ message = "Loading..." }) => (
  <div className="flex items-center justify-center py-16">
    <div className="flex items-center gap-3 rounded-full border border-forest/10 bg-sand px-6 py-3 text-sm font-medium text-forest shadow-card">
      <span className="h-3 w-3 animate-pulse rounded-full bg-forest" />
      {message}
    </div>
  </div>
);
