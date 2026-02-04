import { Outlet } from "react-router";
import type { NavItemType } from "@/components/application/app-navigation/config";
import { SidebarNavigationSimple } from "@/components/application/app-navigation/sidebar-navigation/sidebar-simple";

export default function DashboardLayout() {
    const navigationItems: NavItemType[] = [
        {
            label: "Suscripción",
            href: "/subscription",
        },
        {
            label: "Registro de llamadas",
            href: "/call-logs",
        },
    ];

    return (
        <div className="flex h-screen w-screen">
            <SidebarNavigationSimple items={navigationItems} />
            <div className="flex-1 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
}
