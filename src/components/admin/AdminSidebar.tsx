"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Building2,
    MessageSquare,
    Settings,
    Home,
    ChevronLeft,
    Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const adminNavItems = [
    {
        href: "/admin",
        label: "Dashboard",
        icon: LayoutDashboard,
    },
    {
        href: "/admin/properties",
        label: "Properties",
        icon: Building2,
    },
    {
        href: "/admin/messages",
        label: "Messages",
        icon: MessageSquare,
    },
    {
        href: "/admin/settings",
        label: "Settings",
        icon: Settings,
    },
];

function NavLinks({ onClick, unreadCount = 0 }: { onClick?: () => void; unreadCount?: number }) {
    const pathname = usePathname();

    return (
        <nav className="space-y-2">
            {adminNavItems.map((item) => {
                const isActive = pathname === item.href ||
                    (item.href !== "/admin" && pathname.startsWith(item.href));

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClick}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                            isActive
                                ? "bg-[#C9A227] text-black font-medium"
                                : "text-gray-400 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <div className="flex w-full items-center justify-between">
                            <div className="flex items-center gap-3">
                                <item.icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </div>
                            {item.label === "Messages" && unreadCount > 0 && (
                                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    {unreadCount}
                                </span>
                            )}
                        </div>
                    </Link>
                );
            })}
        </nav>
    );
}

export function AdminSidebar({ unreadCount = 0 }: { unreadCount?: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex fixed left-0 top-16 bottom-0 w-64 flex-col bg-[#1A1A1A] border-r border-white/10 z-40">
                <div className="p-6">
                    <h2 className="text-white font-semibold text-lg mb-6">Admin Panel</h2>
                    <NavLinks unreadCount={unreadCount} />
                </div>

                {/* Back to Site */}
                <div className="mt-auto p-6 border-t border-white/10">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-gray-400 hover:text-[#C9A227] transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        <Home className="w-4 h-4" />
                        <span>Back to Site</span>
                    </Link>
                </div>
            </aside>

            {/* Mobile Sidebar */}
            <div className="lg:hidden fixed top-20 left-4 z-50">
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild>
                        <Button
                            variant="outline"
                            size="icon"
                            className="bg-[#1A1A1A] border-white/10 text-white"
                        >
                            <Menu className="w-5 h-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent
                        side="left"
                        className="w-64 bg-[#1A1A1A] border-r border-white/10 p-0"
                    >
                        <div className="p-6">
                            <h2 className="text-white font-semibold text-lg mb-6">
                                Admin Panel
                            </h2>
                            <NavLinks onClick={() => setIsOpen(false)} unreadCount={unreadCount} />
                        </div>

                        <div className="mt-auto p-6 border-t border-white/10">
                            <Link
                                href="/"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-2 text-gray-400 hover:text-[#C9A227] transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                <Home className="w-4 h-4" />
                                <span>Back to Site</span>
                            </Link>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
}
