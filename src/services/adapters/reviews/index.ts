import { HttpReviewsAdapter } from "./reviews.http";
import { MockReviewsAdapter } from "./reviews.mock";
import { ReviewsAdapter } from "./reviews.adapter";

export type { ReviewsAdapter } from "./reviews.adapter";

// VITE_REVIEWS_MODE=http switches to the real backend
export const reviewsAdapter: ReviewsAdapter = import.meta.env.VITE_REVIEWS_MODE === "http" ? new HttpReviewsAdapter() : new MockReviewsAdapter();
