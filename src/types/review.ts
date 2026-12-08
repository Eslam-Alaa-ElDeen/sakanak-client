// Module B: reviews, ratings and tenant score (mocked by the adapter until the backend exists)
export interface ReviewAuthor { _id: string; fullName: string; image: string | null; isVerifiedStay: boolean }

export interface Review {
    _id: string;
    propertyId: string;
    author: ReviewAuthor;
    rating: number;
    title: string;
    comment: string;
    pros: string[];
    cons: string[];
    createdAt: string;
    updatedAt: string | null;
    ownerReply: { text: string; createdAt: string } | null;
}

export interface RatingBreakdown {
    average: number;
    total: number;
    // index 0 = five stars ... index 4 = one star
    distribution: [number, number, number, number, number];
}

export type ReviewSort = "newest" | "highest" | "lowest";

export interface ReviewQuery { sort?: ReviewSort; rating?: number; verifiedOnly?: boolean; page?: number; limit?: number }

export interface WriteReviewInput {
    rating: number;
    title: string;
    comment: string;
    pros: string[];
    cons: string[];
}

export interface TenantScore {
    studentId: string;
    score: number; // 0 - 100
    label: "Excellent" | "Good" | "Fair" | "Needs work";
    metrics: { reliability: number; cleanliness: number; communication: number; onTimePayment: number }; // 0 - 5
    reviewsCount: number;
}

export interface TenantReview {
    _id: string;
    studentId: string;
    ownerName: string;
    propertyTitle: string;
    rating: number;
    comment: string;
    createdAt: string;
}
