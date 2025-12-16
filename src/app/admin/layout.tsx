import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import { isAdminEmail } from "@/lib/utils";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

import { getDashboardStats } from "@/actions/admin";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await currentUser();

    // Check if user is logged in
    if (!user) {
        redirect("/sign-in");
    }

    // Check if user is admin
    const userEmail = user.emailAddresses[0]?.emailAddress;
    if (!isAdminEmail(userEmail)) {
        redirect("/");
    }

    const stats = await getDashboardStats();

    return (
        <div className="min-h-screen bg-[#0D0D0D] pt-16">
            <div className="flex">
                {/* Sidebar */}
                <AdminSidebar unreadCount={stats.unreadMessages} />

                {/* Main Content */}
                <main className="flex-1 ml-0 lg:ml-64 p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
