import { SITE_URL } from "../lib/data";

export const Seo = ({ title, description, path = "/", image = "/og.png", type = "website" }) => {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const img = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </>
  );
};
