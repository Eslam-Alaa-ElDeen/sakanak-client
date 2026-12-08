import { useState } from "react";
import { ErrorState, Spinner } from "../../../components/ui";
import { useOccupancy } from "../hooks/useOccupancy";
import { OccupancySummary } from "./OccupancySummary";
import { RoomBeds } from "./RoomBeds";
import { ExportButton } from "./ExportButton";
import { ReviewsSection } from "../../reviews/components/ReviewsSection";
import { ReviewTenantModal } from "../../reviews/components/ReviewTenantModal";

export function OccupancyView({ propertyId }: { propertyId: string }) {
    const { data, loading, error, reload } = useOccupancy(propertyId);
    // after a move-out the lister is asked to review the tenant
    const [reviewing, setReviewing] = useState<string | null>(null);

    if (loading && !data) return <Spinner />;
    if (error) return <ErrorState message={error} onRetry={reload} />;
    if (!data) return null;

    return (
        <div className="space-y-4">
            <div className="flex justify-end"><ExportButton propertyId={propertyId} /></div>
            <OccupancySummary view={data} />
            {data.rooms.map((room) => (
                <RoomBeds key={room._id} room={room} propertyId={propertyId} propertyTitle={data.property.title} onChanged={reload} onReviewTenant={setReviewing} />
            ))}
            <ReviewsSection propertyId={propertyId} mode="owner" />
            {reviewing && <ReviewTenantModal open studentId={reviewing} propertyTitle={data.property.title} onClose={() => setReviewing(null)} onSaved={() => undefined} />}
        </div>
    );
}
