import { Paginated, RatingBreakdown, Review, ReviewQuery, TenantReview, TenantScore, WriteReviewInput } from "../../../types";
import { tokenStore } from "../../api/tokenStore";
import { readJson, writeJson } from "../../../utils/storage";
import { ReviewsAdapter } from "./reviews.adapter";

interface Store { reviews: Review[]; tenantReviews: TenantReview[] }

const KEY = "sk_mock_reviews_v1";
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();
const uid = () => `r_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const SAMPLE = [
    { name: "Nour Samir", rating: 5, title: "Felt like home", comment: "Very clean flat, quiet at night and the owner replies fast.", pros: ["Clean", "Quiet", "Fast Wi-Fi"], cons: [], verified: true },
    { name: "Karim Hassan", rating: 4, title: "Good value", comment: "Close to campus. The water pressure is low sometimes.", pros: ["Near campus", "Fair price"], cons: ["Water pressure"], verified: true },
    { name: "Laila Adel", rating: 3, title: "Okay for a semester", comment: "Nice roommates, but the kitchen is small.", pros: ["Friendly roommates"], cons: ["Small kitchen"], verified: false },
];

// the sample reviews are generated from the property id, so every property has the same data after a reload
const seedFor = (propertyId: string): Review[] =>
    SAMPLE.map((s, i) => ({
        _id: `seed_${propertyId}_${i}`, propertyId,
        author: { _id: `seed_u_${i}`, fullName: s.name, image: null, isVerifiedStay: s.verified },
        rating: s.rating, title: s.title, comment: s.comment, pros: s.pros, cons: s.cons,
        createdAt: daysAgo(10 + i * 20), updatedAt: null,
        ownerReply: i === 0 ? { text: "Thank you Nour, it was a pleasure hosting you!", createdAt: daysAgo(8) } : null,
    }));

const load = (): Store => readJson<Store>(KEY, { reviews: [], tenantReviews: [] });
const save = (store: Store) => writeJson(KEY, store);
const allFor = (propertyId: string, store: Store): Review[] => [...store.reviews.filter((r) => r.propertyId === propertyId), ...seedFor(propertyId)];

const me = () => tokenStore.getUser();

const labelOf = (score: number): TenantScore["label"] => (score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Fair" : "Needs work");

// the same student id always gives the same score, so the UI is stable
const hash = (text: string) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export class MockReviewsAdapter implements ReviewsAdapter {
    async breakdown(propertyId: string): Promise<RatingBreakdown> {
        await delay();
        const list = allFor(propertyId, load());
        const distribution: RatingBreakdown["distribution"] = [0, 0, 0, 0, 0];
        list.forEach((r) => { distribution[5 - r.rating] = (distribution[5 - r.rating] ?? 0) + 1; });
        const total = list.length;
        const average = total ? Math.round((list.reduce((s, r) => s + r.rating, 0) / total) * 10) / 10 : 0;
        return { average, total, distribution };
    }

    async list(propertyId: string, { sort = "newest", rating, verifiedOnly, page = 1, limit = 5 }: ReviewQuery): Promise<Paginated<Review>> {
        await delay();
        let list = allFor(propertyId, load());
        if (rating) list = list.filter((r) => r.rating === rating);
        if (verifiedOnly) list = list.filter((r) => r.author.isVerifiedStay);
        list.sort((a, b) =>
            sort === "highest" ? b.rating - a.rating : sort === "lowest" ? a.rating - b.rating : b.createdAt.localeCompare(a.createdAt)
        );
        const start = (page - 1) * limit;
        return { dataInfo: { count: list.length, totalPages: Math.max(1, Math.ceil(list.length / limit)), page, limit }, data: list.slice(start, start + limit) };
    }

    async mine(propertyId: string): Promise<Review | null> {
        const user = me();
        return user ? load().reviews.find((r) => r.propertyId === propertyId && r.author._id === user._id) ?? null : null;
    }

    async canReview(): Promise<boolean> {
        // the real backend decides this from the bookings (approved / movedIn / movedOut)
        return me()?.role === "student";
    }

    async create(propertyId: string, input: WriteReviewInput): Promise<Review> {
        await delay();
        const user = me();
        if (!user) throw new Error("Please log in");
        const store = load();
        if (store.reviews.some((r) => r.propertyId === propertyId && r.author._id === user._id)) throw new Error("You already reviewed this property");
        const review: Review = {
            _id: uid(), propertyId, author: { _id: user._id, fullName: user.fullName, image: user.image, isVerifiedStay: true },
            ...input, createdAt: new Date().toISOString(), updatedAt: null, ownerReply: null,
        };
        store.reviews.unshift(review);
        save(store);
        return review;
    }

    async update(reviewId: string, input: WriteReviewInput): Promise<Review> {
        await delay();
        const store = load();
        const review = store.reviews.find((r) => r._id === reviewId);
        if (!review) throw new Error("Review not found");
        Object.assign(review, input, { updatedAt: new Date().toISOString() });
        save(store);
        return review;
    }

    async reply(reviewId: string, text: string): Promise<Review> {
        await delay();
        const store = load();
        let review = store.reviews.find((r) => r._id === reviewId);
        if (!review) {
            // a seeded review: keep the reply in the store so it survives a reload
            const propertyId = reviewId.split("_")[1] ?? "";
            const seeded = seedFor(propertyId).find((r) => r._id === reviewId);
            if (!seeded) throw new Error("Review not found");
            store.reviews.push(seeded);
            review = seeded;
        }
        review.ownerReply = { text, createdAt: new Date().toISOString() };
        save(store);
        return review;
    }

    async tenantScore(studentId: string): Promise<TenantScore> {
        await delay();
        const store = load();
        const reviews = store.tenantReviews.filter((r) => r.studentId === studentId);
        const h = hash(studentId);
        const base = (offset: number) => 3.6 + (((h >> offset) % 14) / 10); // 3.6 .. 4.9
        const metrics = {
            reliability: Math.min(5, Math.round(base(0) * 10) / 10),
            cleanliness: Math.min(5, Math.round(base(3) * 10) / 10),
            communication: Math.min(5, Math.round(base(5) * 10) / 10),
            onTimePayment: Math.min(5, Math.round(base(7) * 10) / 10),
        };
        const average = (metrics.reliability + metrics.cleanliness + metrics.communication + metrics.onTimePayment) / 4;
        const score = Math.round((average / 5) * 100);
        return { studentId, score, label: labelOf(score), metrics, reviewsCount: reviews.length + 2 };
    }

    async tenantReviews(studentId: string): Promise<TenantReview[]> {
        await delay();
        const mine = load().tenantReviews.filter((r) => r.studentId === studentId);
        const seeded: TenantReview[] = [
            { _id: `seed_t_${studentId}_1`, studentId, ownerName: "Ahmed El-Sayed", propertyTitle: "Dokki Student Flat", rating: 5, comment: "Always on time with the rent and kept the room tidy.", createdAt: daysAgo(60) },
            { _id: `seed_t_${studentId}_2`, studentId, ownerName: "Mona Fathy", propertyTitle: "Maadi Garden Studio", rating: 4, comment: "Respectful and easy to communicate with.", createdAt: daysAgo(200) },
        ];
        return [...mine, ...seeded];
    }

    async reviewTenant(studentId: string, input: { rating: number; comment: string; propertyTitle: string }): Promise<TenantReview> {
        await delay();
        const store = load();
        const review: TenantReview = { _id: uid(), studentId, ownerName: me()?.fullName ?? "Owner", createdAt: new Date().toISOString(), ...input };
        store.tenantReviews.unshift(review);
        save(store);
        return review;
    }
}
