import { ErrorState, ProgressBar, Spinner } from "../../../components/ui";
import { useQuery } from "../../../hooks/useQuery";
import { reviewsAdapter } from "../../../services/adapters/reviews";
import { TenantScoreGauge } from "./TenantScoreGauge";

const METRICS = [
    ["reliability", "Reliability"],
    ["cleanliness", "Cleanliness"],
    ["communication", "Communication"],
    ["onTimePayment", "On-time payment"],
] as const;

interface Props { studentId: string; compact?: boolean }

export function TenantScoreCard({ studentId, compact }: Props) {
    const { data, loading, error, reload } = useQuery(() => reviewsAdapter.tenantScore(studentId), [studentId]);

    if (loading && !data) return <Spinner />;
    if (error) return <ErrorState message={error} onRetry={reload} />;
    if (!data) return null;

    return (
        <div className="card space-y-3">
            <TenantScoreGauge score={data.score} label={data.label} />
            <p className="text-center text-xs text-slate-500">Based on {data.reviewsCount} listers' reviews</p>
            {!compact && (
                <div className="space-y-2">
                    {METRICS.map(([key, label]) => (
                        <div key={key} className="space-y-1">
                            <div className="flex justify-between text-sm"><span>{label}</span><b>{data.metrics[key].toFixed(1)}</b></div>
                            <ProgressBar value={data.metrics[key]} max={5} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
