// the backend streams the private images from /user/image/<key> and it needs the bearer token,
// so an <img src> cannot call it directly. AuthImage downloads it as a blob (see components/shared/AuthImage)
export const imagePath = (key: string): string => `/user/image/${key.split("/").map(encodeURIComponent).join("/")}`;

const FALLBACK_PHOTOS = ["/onboarding1.jpg", "/onboarding22.jpg"] as const;

/** Picks a deterministic fallback photo for properties that have no uploaded photos. */
export const fallbackPropertyPhoto = (seed = ""): string => {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    return FALLBACK_PHOTOS[hash % FALLBACK_PHOTOS.length]!;
};
