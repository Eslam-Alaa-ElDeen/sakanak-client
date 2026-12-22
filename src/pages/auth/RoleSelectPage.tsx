import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2, CheckCircle2, GraduationCap } from "lucide-react";
import { AuthLayout } from "../../components/shared/AuthLayout";
import { Button } from "../../components/ui";

const OPTIONS = [
    { key: "student", label: "Student", text: "Find apartments, beds and roommate groups near your university.", icon: GraduationCap },
    { key: "owner", label: "Property Owner", text: "List properties, manage beds and review student requests.", icon: Building2 },
] as const;

export function RoleSelectPage() {
    const [role, setRole] = useState<"student" | "owner">("student");
    const navigate = useNavigate();

    return (
        <AuthLayout title="How will you use SAKANAK?">
            <div className="space-y-3">
                {OPTIONS.map((o) => {
                    const selected = role === o.key;
                    const Icon = o.icon;
                    return (
                        <button
                            key={o.key}
                            type="button"
                            onClick={() => setRole(o.key)}
                            aria-pressed={selected}
                            className={`group w-full rounded-2xl p-4 text-start border-2 flex items-start gap-3.5 transition-all duration-200 ease-out active:scale-[0.99] ${
                                selected
                                    ? "bg-lb border-navy shadow-md -translate-y-0.5 ring-4 ring-sel/60"
                                    : "bg-white border-transparent shadow-sm hover:border-sel hover:bg-lb/50 hover:shadow-md hover:-translate-y-0.5"
                            }`}
                        >
                            <span
                                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                                    selected
                                        ? "bg-navy text-white scale-105 shadow-sm"
                                        : "bg-lb text-navy group-hover:bg-sel group-hover:scale-105"
                                }`}
                            >
                                <Icon size={22} />
                            </span>
                            <div className="flex-1 min-w-0">
                                <b className="block text-dark">{o.label}</b>
                                <div className="text-sm text-slate-600">{o.text}</div>
                            </div>
                            <CheckCircle2
                                size={20}
                                className={`shrink-0 mt-1 transition-all duration-200 ${
                                    selected
                                        ? "text-teal scale-100 opacity-100"
                                        : "text-slate-300 scale-90 opacity-40 group-hover:opacity-75"
                                }`}
                            />
                        </button>
                    );
                })}
            </div>
            <Button
                className="w-full shadow-sm hover:shadow-md active:scale-[0.99]"
                onClick={() => navigate(`/signup?role=${role}`)}
            >
                Continue <ArrowRight size={18} />
            </Button>
        </AuthLayout>
    );
}
