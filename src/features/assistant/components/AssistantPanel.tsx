import { FormEvent, useEffect, useRef, useState } from "react";
import { Send, Trash2 } from "lucide-react";
import { Button } from "../../../components/ui";
import { AssistantSearchInput } from "../../../types";
import { useAssistant } from "../hooks/useAssistant";
import { AssistantFilters, AssistantFilterState, EMPTY_FILTERS } from "./AssistantFilters";
import { AssistantTurn } from "./AssistantTurn";

const SUGGESTIONS = [
    "عايز سرير متاح للطلاب الذكور قريب من جامعة دمنهور",
    "شقة رخيصة فيها واي فاي ومكيف",
    "Cheap shared room near campus",
    "ازاي بدفع الإيجار؟",
];

export function AssistantPanel() {
    const { turns, ask, busy, clear } = useAssistant();
    const [text, setText] = useState("");
    const [filters, setFilters] = useState<AssistantFilterState>(EMPTY_FILTERS);
    const bottom = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottom.current?.scrollIntoView({ behavior: "smooth" });
    }, [turns]);

    // only the filters that the student selected are sent
    const send = (query: string) => {
        const clean = query.trim();
        if (clean.length < 2 || busy) return;
        const input: AssistantSearchInput = { query: clean };
        if (filters.type) input.type = filters.type;
        if (filters.university) input.university = filters.university;
        if (filters.maxPrice !== "") input.maxPrice = filters.maxPrice;
        if (filters.genderPolicy) input.genderPolicy = filters.genderPolicy;
        if (filters.availableOnly) input.availableOnly = true;
        void ask(input);
        setText("");
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        send(text);
    };

    return (
        <div className="space-y-4">
            <div className="card space-y-3">
                <p className="text-sm text-slate-600">Describe the place you want (Arabic or English). The assistant searches the listings and shows the closest matches.</p>
                <AssistantFilters value={filters} onChange={setFilters} />
            </div>

            {!turns.length && (
                <div className="flex gap-2 flex-wrap">
                    {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="bg-lb text-navy text-sm rounded-full px-3 py-2" dir="auto">{s}</button>)}
                </div>
            )}

            <div className="space-y-6">
                {turns.map((turn) => <AssistantTurn key={turn.id} turn={turn} />)}
                <div ref={bottom} />
            </div>

            <form onSubmit={submit} className="flex gap-2 sticky bottom-20 md:bottom-4">
                {turns.length > 0 && <Button type="button" variant="secondary" onClick={clear} aria-label="Clear"><Trash2 size={18} /></Button>}
                <input className="inp" dir="auto" placeholder="مثال: سرير قريب من الجامعة بأقل من 2000" value={text} maxLength={300} onChange={(e) => setText(e.target.value)} />
                <Button type="submit" disabled={busy || text.trim().length < 2} aria-label="Search"><Send size={18} /></Button>
            </form>
        </div>
    );
}
