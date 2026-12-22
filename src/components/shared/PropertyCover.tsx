import { AuthImage } from "./AuthImage";
import { fallbackPropertyPhoto } from "../../utils/images";

interface Props { photo: string | null | undefined; alt: string; seed?: string; className?: string }

export function PropertyCover({ photo, alt, seed, className = "h-44 w-full object-cover" }: Props) {
    if (!photo) return <img src={fallbackPropertyPhoto(seed ?? alt)} alt={alt} className={className} />;
    return <AuthImage imageKey={photo} alt={alt} className={className} />;
}
