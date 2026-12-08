import { RatingBreakdown, Review, ReviewQuery, TenantReview, TenantScore, WriteReviewInput } from "../../../types";
import { Paginated } from "../../../types";

export interface ReviewsAdapter {
    breakdown(propertyId: string): Promise<RatingBreakdown>;
    list(propertyId: string, query: ReviewQuery): Promise<Paginated<Review>>;
    // the review of the current user for this property (null if none)
    mine(propertyId: string): Promise<Review | null>;
    // a student can review only after a stay (approved / moved in / moved out booking)
    canReview(propertyId: string): Promise<boolean>;
    create(propertyId: string, input: WriteReviewInput): Promise<Review>;
    update(reviewId: string, input: WriteReviewInput): Promise<Review>;
    // the lister answers once per review
    reply(reviewId: string, text: string): Promise<Review>;

    tenantScore(studentId: string): Promise<TenantScore>;
    tenantReviews(studentId: string): Promise<TenantReview[]>;
    // the owner writes a review about a tenant after the stay
    reviewTenant(studentId: string, input: { rating: number; comment: string; propertyTitle: string }): Promise<TenantReview>;
}
