import { Paginated, RatingBreakdown, Review, ReviewQuery, TenantReview, TenantScore, WriteReviewInput } from "../../../types";
import { api } from "../../api/client";
import { ReviewsAdapter } from "./reviews.adapter";

// The REAL adapter for the future reviews module of the backend. Routes it expects:
//   GET   /review/property/:propertyId/breakdown
//   GET   /review/property/:propertyId?sort&rating&verifiedOnly&page&limit
//   GET   /review/property/:propertyId/mine        (data: Review | null)
//   GET   /review/property/:propertyId/can-review  (data: {allowed: boolean})
//   POST  /review/property/:propertyId             PATCH /review/:reviewId        PATCH /review/:reviewId/reply {text}
//   GET   /tenant/:studentId/score                 GET /tenant/:studentId/reviews     POST /tenant/:studentId/reviews
export class HttpReviewsAdapter implements ReviewsAdapter {
    async breakdown(propertyId: string) {
        return (await api.get<RatingBreakdown>(`/review/property/${propertyId}/breakdown`)).data;
    }
    async list(propertyId: string, query: ReviewQuery) {
        return (await api.get<Paginated<Review>>(`/review/property/${propertyId}`, { ...query })).data;
    }
    async mine(propertyId: string) {
        return (await api.get<Review | null>(`/review/property/${propertyId}/mine`)).data;
    }
    async canReview(propertyId: string) {
        return (await api.get<{ allowed: boolean }>(`/review/property/${propertyId}/can-review`)).data.allowed;
    }
    async create(propertyId: string, input: WriteReviewInput) {
        return (await api.post<Review>(`/review/property/${propertyId}`, input)).data;
    }
    async update(reviewId: string, input: WriteReviewInput) {
        return (await api.patch<Review>(`/review/${reviewId}`, input)).data;
    }
    async reply(reviewId: string, text: string) {
        return (await api.patch<Review>(`/review/${reviewId}/reply`, { text })).data;
    }
    async tenantScore(studentId: string) {
        return (await api.get<TenantScore>(`/tenant/${studentId}/score`)).data;
    }
    async tenantReviews(studentId: string) {
        return (await api.get<TenantReview[]>(`/tenant/${studentId}/reviews`)).data;
    }
    async reviewTenant(studentId: string, input: { rating: number; comment: string; propertyTitle: string }) {
        return (await api.post<TenantReview>(`/tenant/${studentId}/reviews`, input)).data;
    }
}
