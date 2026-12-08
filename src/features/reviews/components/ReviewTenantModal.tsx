import { useState } from "react";
import { Button, Modal, StarRating, Textarea } from "../../../components/ui";
import { reviewsAdapter } from "../../../services/adapters/reviews";
import { useMutation } from "../../../hooks/useMutation";

interface Props { open: boolean; studentId: string; propertyTitle: string; onClose: () => void; onSaved: () => void }

// the lister rates a tenant after the stay (feeds the tenant score)
export function ReviewTenantModal({ open, studentId, propertyTitle, onClose, onSaved }: Props) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const { run, loading } = useMutation(
        () => reviewsAdapter.reviewTenant(studentId, { rating, comment: comment.trim(), propertyTitle }),
        "Tenant review saved"
    );

    const save = async () => {
        if (rating < 1 || comment.trim().length < 5) return;
        if (await run()) {
            setRating(0);
            setComment("");
            onSaved();
            onClose();
        }
    };

    return (
        <Modal open={open} onClose={onClose} title="Review this tenant">
            <StarRating value={rating} size={28} onChange={setRating} />
            <Textarea placeholder="How was the stay? (rent on time, cleanliness...)" value={comment} onChange={(e) => setComment(e.target.value)} />
            <Button className="w-full" loading={loading} disabled={rating < 1 || comment.trim().length < 5} onClick={save}>Save</Button>
        </Modal>
    );
}
