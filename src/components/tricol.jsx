// Full-width hairline strip that extends the column's side rails past the page edges.
export const TriCol = () => {
  return (
    <div className="h-8 sm:h-12 flex" aria-hidden="true">
      <div className="flex-1 min-w-3 h-full border-y-2 border-muted" />
      <div className="w-full max-w-3xl h-full border-2 border-muted" />
      <div className="flex-1 min-w-3 h-full border-y-2 border-muted" />
    </div>
  );
};
