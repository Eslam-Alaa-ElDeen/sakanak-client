import { useEffect, useState } from "react";
import { Review, WriteReviewInput } from "../../../types";
import { Button, Input, Modal, StarRating, Textarea } from "../../../components/ui";
import { reviewsAdapter } from "../../../services/adapters/reviews";
import { useMutation } from "../../../hooks/useMutation";
import { Errors } from "../../../utils/validators";

interface Props { open: boolean; propertyId: string; existing: Review | null; onClose: () => void; onSaved: () => void }

const EMPTY = { rating: 0, title: "", comment: "", pros: "", cons: "" };
const toTags = (value: string): string[] => value.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 5);

export function ReviewFormModal({ open, propertyId, existing, onClose, onSaved }: Props) {
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState<Errors>({});

    // opens pre-filled when editing
    useEffect(() => {
        if (!open) return;
        setErrors({});
        setForm(existing ? { rating: existing.rating, title: existing.title, comment: existing.comment, pros: existing.pros.join(", "), cons: existing.cons.join(", ") } : EMPTY);
    }, [open, existing]);

    const { run, loading } = useMutation(
        (input: WriteReviewInput) => (existing ? reviewsAdapter.update(existing._id, input) : reviewsAdapter.create(propertyId, input)),
        existing ? "Review updated" : "Thanks for your review"
    );

    const save = async () => {
        const found: Errors = {};
        if (form.rating < 1) found.rating = "Choose a rating";
        if (form.title.trim().length < 3) found.title = "Add a short title";
        if (form.comment.trim().length < 10) found.comment = "Tell us a bit more (10+ characters)";
        setErrors(found);
        if (Object.keys(found).length) return;

        const saved = await run({ rating: form.rating, title: form.title.trim(), comment: form.comment.trim(), pros: toTags(form.pros), cons: toTags(form.cons) });
        if (saved) {
            onSaved();
            onClose();
        }
    };

    return (
        <Modal open={open} onClose={onClose} title={existing ? "Edit your review" : "Write a review"} wide>
            <div className="space-y-1">
                <StarRating value={form.rating} size={28} onChange={(rating) => setForm({ ...form, rating })} />
                {errors.rating && <span className="text-xs text-red-600">{errors.rating}</span>}
            </div>
            <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} error={errors.title} maxLength={80} />
            <Textarea placeholder="Share your experience" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} error={errors.comment} maxLength={1000} />
            <Input placeholder="Pros (comma separated)" value={form.pros} onChange={(e) => setForm({ ...form, pros: e.target.value })} hint="e.g. Clean, Quiet, Near campus" />
            <Input placeholder="Cons (comma separated)" value={form.cons} onChange={(e) => setForm({ ...form, cons: e.target.value })} />
            <Button className="w-full" loading={loading} onClick={save}>{existing ? "Save changes" : "Submit review"}</Button>
        </Modal>
    );
}
