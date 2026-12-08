import { RatingBreakdown } from "../../../types";
import { StarRating } from "../../../components/ui";

interface Props { breakdown: RatingBreakdown; selected: number | undefined; onSelect: (rating: number | undefined) => void }

export function RatingSummary({ breakdown, selected, onSelect }: Props) {
    return (
        <div className="flex gap-6 items-center flex-wrap">
            <div className="text-center">
                <div className="text-4xl font-bold">{breakdown.total ? breakdown.average.toFixed(1) : "–"}</div>
                <StarRating value={breakdown.average} />
                <div className="text-xs text-slate-500">{breakdown.total} reviews</div>
            </div>
            <div className="flex-1 min-w-48 space-y-1">
                {breakdown.distribution.map((count, i) => {
                    const stars = 5 - i;
                    const percent = breakdown.total ? (count / breakdown.total) * 100 : 0;
                    return (
                        <button key={stars} onClick={() => onSelect(selected === stars ? undefined : stars)} className={`w-full flex items-center gap-2 text-xs ${selected === stars ? "font-semibold" : ""}`}>
                            <span className="w-3">{stars}</span>
                            <span className="flex-1 h-2 bg-lb rounded-full overflow-hidden"><span className="block h-2 bg-amber-500" style={{ width: `${percent}%` }} /></span>
                            <span className="w-5 text-end">{count}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
