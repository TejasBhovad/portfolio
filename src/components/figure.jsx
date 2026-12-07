// Full-width image cell with its intrinsic size set, so nothing shifts as it loads.
export const Figure = ({ src, width = 1200, height = 630, alt, caption, eager = false, className = "" }) => (
  <figure className={`group flex flex-col bg-background overflow-hidden ${className}`}>
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className="w-full h-auto block bg-fill"
    />
    {caption && (
      <figcaption className="text-small text-ink-muted px-4 sm:px-6 py-2 border-t-2 border-muted">
        {caption}
      </figcaption>
    )}
  </figure>
);

// Breaks out of the article padding to the column edges. A 2px gap over the border colour draws the dividers.
export const Gallery = ({ items = [] }) => {
  const odd = items.length % 2 === 1;
  return (
    <div className="my-6 -mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] border-y-2 border-muted bg-muted grid grid-cols-1 sm:grid-cols-2 gap-0.5">
      {items.map((item, i) => (
        <Figure
          key={item.src}
          {...item}
          caption={item.caption ?? item.alt}
          className={`reveal ${odd && i === items.length - 1 ? "sm:col-span-2" : ""}`}
        />
      ))}
    </div>
  );
};
