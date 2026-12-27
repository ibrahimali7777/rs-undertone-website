/** Title and description of a page, for the browser tab, Google and shared links. */
export function pageInfo(title, description) {
  return {
    title,
    description,
    openGraph: { type: "website", title, description, images: ["/images/share-picture.webp"] },
    twitter: { card: "summary_large_image", title, description, images: ["/images/share-picture.webp"] },
  };
}
