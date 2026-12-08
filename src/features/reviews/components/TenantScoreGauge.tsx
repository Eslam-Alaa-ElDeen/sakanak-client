// a half circle gauge drawn with SVG: the stroke length is the score
export function TenantScoreGauge({ score, label }: { score: number; label: string }) {
    const radius = 60;
    const length = Math.PI * radius;
    const color = score >= 85 ? "#006B5E" : score >= 70 ? "#163A58" : score >= 50 ? "#B7791F" : "#B42318";
    return (
        <div className="relative w-40 mx-auto">
            <svg viewBox="0 0 140 80" className="w-full" role="img" aria-label={`Tenant score ${score} out of 100`}>
                <path d="M10 70 A60 60 0 0 1 130 70" fill="none" stroke="#EAF2FF" strokeWidth="14" strokeLinecap="round" />
                <path d="M10 70 A60 60 0 0 1 130 70" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(score / 100) * length} ${length}`} />
            </svg>
            <div className="absolute inset-x-0 bottom-0 text-center">
                <div className="text-3xl font-bold leading-none">{score}</div>
                <div className="text-xs text-slate-500">{label}</div>
            </div>
        </div>
    );
}
