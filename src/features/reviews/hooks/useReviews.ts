import { useState } from "react";
import { ReviewQuery } from "../../../types";
import { useQuery } from "../../../hooks/useQuery";
import { reviewsAdapter } from "../../../services/adapters/reviews";

export function useReviews(propertyId: string) {
    const [query, setQuery] = useState<ReviewQuery>({ sort: "newest", page: 1, limit: 5 });
    const key = JSON.stringify(query);

    const breakdown = useQuery(() => reviewsAdapter.breakdown(propertyId), [propertyId]);
    const list = useQuery(() => reviewsAdapter.list(propertyId, query), [propertyId, key]);
    const mine = useQuery(() => reviewsAdapter.mine(propertyId), [propertyId]);
    const allowed = useQuery(() => reviewsAdapter.canReview(propertyId), [propertyId]);

    const change = (patch: Partial<ReviewQuery>) => setQuery((prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }));

    // after write / reply everything on the screen must be fresh
    const refresh = async () => {
        await Promise.all([breakdown.reload(), list.reload(), mine.reload()]);
    };

    return { query, change, breakdown, list, mine, allowed, refresh };
}
