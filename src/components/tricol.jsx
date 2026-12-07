// Full-width hairline strip that extends the column's side rails past the page edges.
// edge="top" overlaps the navbar's top border, edge="bottom" overlaps the content box's bottom border,
// so each meeting point draws one 2px line instead of two.
export const TriCol = ({ edge = "top" }) => {
  return (
    <div className={`h-8 sm:h-12 flex ${edge === "top" ? "-mb-0.5" : "-mt-0.5"}`} aria-hidden="true">
      <div className="flex-1 min-w-3 h-full border-y-2 border-muted" />
      <div className="w-full max-w-3xl h-full border-2 border-muted" />
      <div className="flex-1 min-w-3 h-full border-y-2 border-muted" />
    </div>
  );
};
