import { useState } from "react";
import { BadgeCheck, ThumbsDown, ThumbsUp } from "lucide-react";
import { Review } from "../../../types";
import { Avatar, Button, StarRating } from "../../../components/ui";
import { formatDate } from "../../../utils/format";
import { reviewsAdapter } from "../../../services/adapters/reviews";
import { useMutation } from "../../../hooks/useMutation";

interface Props { review: Review; isMine: boolean; canReply: boolean; onEdit: () => void; onChanged: () => void }

export function ReviewCard({ review: r, isMine, canReply, onEdit, onChanged }: Props) {
    const [replying, setReplying] = useState(false);
    const [text, setText] = useState("");
    const { run, loading } = useMutation((value: string) => reviewsAdapter.reply(r._id, value), "Reply posted");

    const sendReply = async () => {
        if (text.trim().length < 2) return;
        if (await run(text.trim())) {
            setReplying(false);
            setText("");
            onChanged();
        }
    };

    return (
        <div className="card space-y-2">
            <div className="flex items-center gap-3">
                <Avatar name={r.author.fullName} image={r.author.image} size={36} />
                <div className="flex-1 min-w-0">
                    <div className="font-medium flex items-center gap-2 flex-wrap">
                        {r.author.fullName}
                        {r.author.isVerifiedStay && <span className="text-xs bg-mint text-teal px-2 py-0.5 rounded-full inline-flex items-center gap-1"><BadgeCheck size={12} /> Verified stay</span>}
                    </div>
                    <div className="text-xs text-slate-500">{formatDate(r.createdAt)}{r.updatedAt && " • edited"}</div>
                </div>
                <StarRating value={r.rating} />
            </div>
            <div className="font-semibold">{r.title}</div>
            <p className="text-sm">{r.comment}</p>
            {(r.pros.length > 0 || r.cons.length > 0) && (
                <div className="flex gap-2 flex-wrap">
                    {r.pros.map((p) => <span key={p} className="text-xs bg-mint text-teal px-2 py-1 rounded-full inline-flex items-center gap-1"><ThumbsUp size={11} /> {p}</span>)}
                    {r.cons.map((c) => <span key={c} className="text-xs bg-red text-red-800 px-2 py-1 rounded-full inline-flex items-center gap-1"><ThumbsDown size={11} /> {c}</span>)}
                </div>
            )}
            {r.ownerReply && (
                <div className="bg-lb rounded-xl p-3 text-sm">
                    <div className="font-medium text-navy">Reply from the lister • {formatDate(r.ownerReply.createdAt)}</div>
                    {r.ownerReply.text}
                </div>
            )}
            {isMine && <Button variant="secondary" className="py-2" onClick={onEdit}>Edit my review</Button>}
            {canReply && !r.ownerReply && !replying && <Button variant="secondary" className="py-2" onClick={() => setReplying(true)}>Reply</Button>}
            {replying && (
                <div className="space-y-2">
                    <textarea className="inp" rows={2} placeholder="Write a public reply..." value={text} onChange={(e) => setText(e.target.value)} />
                    <div className="flex gap-2">
                        <Button variant="secondary" onClick={() => setReplying(false)}>Cancel</Button>
                        <Button loading={loading} onClick={sendReply}>Post reply</Button>
                    </div>
                </div>
            )}
        </div>
    );
}
