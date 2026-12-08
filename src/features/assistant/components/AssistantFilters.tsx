import { AssistantDocumentType, GenderPolicy, UNIVERSITIES, University } from "../../../types";
import { universityLabel } from "../../../utils/universities";

export interface AssistantFilterState {
    type: AssistantDocumentType | "";
    university: University | "";
    maxPrice: number | "";
    genderPolicy: GenderPolicy | "";
    availableOnly: boolean;
}

export const EMPTY_FILTERS: AssistantFilterState = { type: "", university: "", maxPrice: "", genderPolicy: "", availableOnly: false };

interface Props { value: AssistantFilterState; onChange: (value: AssistantFilterState) => void }

export function AssistantFilters({ value, onChange }: Props) {
    const set = (patch: Partial<AssistantFilterState>) => onChange({ ...value, ...patch });
    return (
        <div className="flex gap-2 flex-wrap text-sm">
            <select className="inp w-auto" value={value.type} onChange={(e) => set({ type: e.target.value as AssistantFilterState["type"] })}>
                <option value="">Anything</option>
                <option value="apartment">Apartments</option>
                <option value="bed">Beds</option>
                <option value="faq">Questions & answers</option>
            </select>
            <select className="inp w-auto max-w-56" value={value.university} onChange={(e) => set({ university: e.target.value as University | "" })}>
                <option value="">Any university</option>
                {UNIVERSITIES.map((u) => <option key={u} value={u}>{universityLabel(u)}</option>)}
            </select>
            <select className="inp w-auto" value={value.maxPrice} onChange={(e) => set({ maxPrice: e.target.value ? Number(e.target.value) : "" })}>
                <option value="">Any price</option>
                {[1500, 2000, 3000, 4000, 5000, 7000].map((p) => <option key={p} value={p}>Up to {p.toLocaleString()}</option>)}
            </select>
            <select className="inp w-auto" value={value.genderPolicy} onChange={(e) => set({ genderPolicy: e.target.value as GenderPolicy | "" })}>
                <option value="">Any gender policy</option>
                <option value="male">Male students</option>
                <option value="female">Female students</option>
                <option value="any">Mixed</option>
            </select>
            <label className="flex items-center gap-1">
                <input type="checkbox" checked={value.availableOnly} onChange={(e) => set({ availableOnly: e.target.checked })} /> Available only
            </label>
        </div>
    );
}
