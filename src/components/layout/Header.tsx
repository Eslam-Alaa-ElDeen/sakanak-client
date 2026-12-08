import { Link } from "react-router-dom";
import { Bell } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { useUser } from "../../store/AuthContext";
import { useUnreadCount } from "../../features/notifications/hooks/useUnreadCount";

export function Header() {
    const user = useUser();
    const root = `/${user.role}`;
    const unread = useUnreadCount();

    return (
        <header className="flex justify-end gap-4 p-4 items-center">
            <Link to={`${root}/notifications`} className="relative" aria-label="Notifications">
                <Bell />
                {unread > 0 && (
                    <span className="absolute -top-1 -end-1 bg-teal text-white text-[10px] rounded-full px-1">{unread > 99 ? "99+" : unread}</span>
                )}
            </Link>
            <Link to={`${root}/profile`}><Avatar name={user.fullName} image={user.image} size={34} /></Link>
        </header>
    );
}
