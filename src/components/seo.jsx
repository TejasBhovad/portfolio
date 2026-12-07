import { SITE_URL } from "../lib/data";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const abs = (p) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

// Per-page head tags. Waku hoists <title>, <meta> and <link> into <head>.
export const Seo = ({
  title,
  description,
  path = "/",
  image = "/og.png",
  imageAlt = "Tejas Bhovad, full-stack engineer",
  imageWidth = 1200,
  imageHeight = 630,
  type = "website",
  jsonLd,
  noindex = false,
}) => {
  const url = abs(path === "/" ? "/" : path);
  const img = abs(image);
  const imgType = img.endsWith(".jpg") ? "image/jpeg" : img.endsWith(".webp") ? "image/webp" : "image/png";
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}
      />
      {!noindex && <link rel="canonical" href={url} />}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta property="og:image:type" content={imgType} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:image:alt" content={imageAlt} />
      {type === "profile" && <meta property="profile:first_name" content="Tejas" />}
      {type === "profile" && <meta property="profile:last_name" content="Bhovad" />}

      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [].concat(jsonLd) }) }}
        />
      )}
    </>
  );
};

export const breadcrumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});
