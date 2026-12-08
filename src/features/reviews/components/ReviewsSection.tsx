import { useState } from "react";
import { Button, EmptyState, ErrorState, Pagination, Spinner } from "../../../components/ui";
import { ReviewSort } from "../../../types";
import { useReviews } from "../hooks/useReviews";
import { RatingSummary } from "./RatingSummary";
import { ReviewCard } from "./ReviewCard";
import { ReviewFormModal } from "./ReviewFormModal";

interface Props {
    propertyId: string;
    // the lister can answer reviews, the student can write one
    mode: "student" | "owner";
}

export function ReviewsSection({ propertyId, mode }: Props) {
    const { query, change, breakdown, list, mine, allowed, refresh } = useReviews(propertyId);
    const [formOpen, setFormOpen] = useState(false);

    const canWrite = mode === "student" && allowed.data === true;

    return (
        <section className="card space-y-4">
            <div className="flex justify-between items-center gap-2">
                <h2 className="text-lg font-semibold">Reviews</h2>
                {canWrite && <Button className="py-2" onClick={() => setFormOpen(true)}>{mine.data ? "Edit my review" : "Write a review"}</Button>}
            </div>

            {breakdown.loading && !breakdown.data && <Spinner />}
            {breakdown.data && <RatingSummary breakdown={breakdown.data} selected={query.rating} onSelect={(rating) => change(rating === undefined ? { rating: undefined as unknown as number } : { rating })} />}

            <div className="flex gap-2 flex-wrap items-center text-sm">
                <select className="inp w-auto" value={query.sort} onChange={(e) => change({ sort: e.target.value as ReviewSort })}>
                    <option value="newest">Newest</option>
                    <option value="highest">Highest rated</option>
                    <option value="lowest">Lowest rated</option>
                </select>
                <label className="flex items-center gap-1">
                    <input type="checkbox" checked={!!query.verifiedOnly} onChange={(e) => change({ verifiedOnly: e.target.checked })} /> Verified stays only
                </label>
            </div>

            {list.loading && !list.data && <Spinner />}
            {list.error && <ErrorState message={list.error} onRetry={list.reload} />}
            {list.data && !list.data.data.length && <EmptyState text="No reviews match." />}
            {list.data?.data.map((review) => (
                <ReviewCard
                    key={review._id}
                    review={review}
                    isMine={mine.data?._id === review._id}
                    canReply={mode === "owner"}
                    onEdit={() => setFormOpen(true)}
                    onChanged={refresh}
                />
            ))}
            <Pagination info={list.data?.dataInfo} onPage={(page) => change({ page })} />

            <ReviewFormModal open={formOpen} propertyId={propertyId} existing={mine.data} onClose={() => setFormOpen(false)} onSaved={refresh} />
        </section>
    );
}
