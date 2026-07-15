import { UserCircle2 } from "lucide-react";

export default function SidebarProfile() {
    return (
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">

            <UserCircle2
                size={46}
                className="text-white"
            />

            <div>

                <h3 className="font-semibold text-white">
                    Anthony JALLAGUIER
                </h3>

                <p className="text-sm text-white/70">
                    Administrateur
                </p>

            </div>

        </div>
    );
}