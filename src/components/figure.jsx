// Image with fixed intrinsic size so it never shifts layout.
export const Figure = ({ src, width, height, alt, caption, eager = false, className = "" }) => (
  <figure className={`flex flex-col ${className}`}>
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className="w-full h-auto block bg-muted"
    />
    {(caption ?? alt) && (
      <figcaption className="text-xs sm:text-sm text-primary/55 px-4 sm:px-5 py-2 border-t-2 border-muted">
        {caption ?? alt}
      </figcaption>
    )}
  </figure>
);

// Full-bleed grid of cells inside MDX bodies. The 2px gap over a muted background draws the hairlines.
export const Gallery = ({ items = [] }) => {
  const odd = items.length % 2 === 1;
  return (
    <div className="my-6 sm:my-8 -mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] border-y-2 border-muted bg-muted grid grid-cols-1 sm:grid-cols-2 gap-0.5">
      {items.map((item, i) => (
        <Figure
          key={item.src}
          {...item}
          className={`bg-background ${odd && i === items.length - 1 ? "sm:col-span-2" : ""}`}
        />
      ))}
    </div>
  );
};
