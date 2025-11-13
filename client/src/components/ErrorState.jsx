export const ErrorState = ({ message = "Something went wrong." }) => (
  <div className="rounded-3xl border border-clay/20 bg-clay/10 p-6 text-center text-clay">
    <p className="font-semibold">Oops!</p>
    <p className="mt-2 text-sm text-clay/80">{message}</p>
  </div>
);
