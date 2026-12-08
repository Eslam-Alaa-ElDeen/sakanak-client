import { EmptyState, ErrorState, Spinner, StarRating } from "../../../components/ui";
import { useQuery } from "../../../hooks/useQuery";
import { reviewsAdapter } from "../../../services/adapters/reviews";
import { formatDate } from "../../../utils/format";

export function TenantReviewsList({ studentId, refreshKey = 0 }: { studentId: string; refreshKey?: number }) {
    const { data, loading, error, reload } = useQuery(() => reviewsAdapter.tenantReviews(studentId), [studentId, refreshKey]);
    if (loading && !data) return <Spinner />;
    if (error) return <ErrorState message={error} onRetry={reload} />;
    if (!data?.length) return <EmptyState text="No reviews from listers yet." />;
    return (
        <div className="space-y-2">
            {data.map((r) => (
                <div key={r._id} className="card space-y-1">
                    <div className="flex justify-between"><b>{r.ownerName}</b><StarRating value={r.rating} /></div>
                    <div className="text-xs text-slate-500">{r.propertyTitle} • {formatDate(r.createdAt)}</div>
                    <p className="text-sm">{r.comment}</p>
                </div>
            ))}
        </div>
    );
}
