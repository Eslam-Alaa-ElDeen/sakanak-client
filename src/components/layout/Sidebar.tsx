import { NavLink } from "react-router-dom";
import { NavItem } from "./navItems";
import { useT } from "../../store/LangContext";

export function Sidebar({ items }: { items: NavItem[] }) {
    const { t } = useT();
    return (
        <aside className="hidden md:flex w-60 flex-col gap-1 bg-white p-4 border-e border-sel sticky top-0 h-screen">
            <div className="text-xl font-bold text-navy mb-6">SAKANAK</div>
            {items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                    key={to}
                    to={to}
                    end={!!end}
                    className={({ isActive }) => `flex gap-3 items-center rounded-xl px-3 py-2 ${isActive ? "bg-sel text-navy font-semibold" : "text-slate-600"}`}
                >
                    <Icon size={18} /> {t(label)}
                </NavLink>
            ))}
        </aside>
    );
}
