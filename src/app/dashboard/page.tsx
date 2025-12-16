import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getCurrentUser, getSavedPropertyIds } from "@/actions/user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/lib/utils";
import {
    User,
    Heart,
    Building2,
    Settings,
    Mail,
    ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Your personal dashboard",
};

export default async function DashboardPage() {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    const [clerkUser, dbUser, savedIds] = await Promise.all([
        currentUser(),
        getCurrentUser(),
        getSavedPropertyIds(),
    ]);

    if (!clerkUser) {
        redirect("/sign-in");
    }

    const userName = clerkUser.firstName
        ? `${clerkUser.firstName} ${clerkUser.lastName || ""}`
        : clerkUser.emailAddresses[0]?.emailAddress || "User";

    const userEmail = clerkUser.emailAddresses[0]?.emailAddress;

    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#0D0D0D]">
            <div className="container-custom">
                {/* Welcome Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                    <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16 border-2 border-[#C9A227]">
                            <AvatarImage src={clerkUser.imageUrl} alt={userName} />
                            <AvatarFallback className="bg-[#C9A227] text-black text-xl">
                                {getInitials(userName)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-white">
                                Welcome back, {clerkUser.firstName || "there"}!
                            </h1>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-gray-400">{userEmail}</span>
                                {dbUser?.role === "ADMIN" && (
                                    <Badge className="bg-[#C9A227] text-black">Admin</Badge>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-400 text-sm">Saved Properties</p>
                                    <p className="text-3xl font-bold text-white mt-1">
                                        {savedIds.length}
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                                    <Heart className="w-6 h-6 text-red-500" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-400 text-sm">Account Type</p>
                                    <p className="text-3xl font-bold text-white mt-1 capitalize">
                                        {dbUser?.role?.toLowerCase() || "Buyer"}
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                    <User className="w-6 h-6 text-[#C9A227]" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-400 text-sm">Member Since</p>
                                    <p className="text-xl font-bold text-white mt-1">
                                        {new Date(clerkUser.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                                    <Building2 className="w-6 h-6 text-blue-500" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Link href="/saved">
                        <Card className="bg-[#1A1A1A] border-white/10 hover:border-[#C9A227]/50 transition-colors cursor-pointer group">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                                            <Heart className="w-6 h-6 text-red-500" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold">
                                                Saved Properties
                                            </h3>
                                            <p className="text-gray-400 text-sm">
                                                View your favorites
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#C9A227] transition-colors" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/properties">
                        <Card className="bg-[#1A1A1A] border-white/10 hover:border-[#C9A227]/50 transition-colors cursor-pointer group">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                            <Building2 className="w-6 h-6 text-[#C9A227]" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold">
                                                Browse Properties
                                            </h3>
                                            <p className="text-gray-400 text-sm">
                                                Explore our listings
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#C9A227] transition-colors" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/contact">
                        <Card className="bg-[#1A1A1A] border-white/10 hover:border-[#C9A227]/50 transition-colors cursor-pointer group">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                                            <Mail className="w-6 h-6 text-blue-500" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold">Contact Us</h3>
                                            <p className="text-gray-400 text-sm">Get in touch</p>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#C9A227] transition-colors" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>

                    {dbUser?.role === "ADMIN" && (
                        <Link href="/admin">
                            <Card className="bg-[#1A1A1A] border-[#C9A227]/30 hover:border-[#C9A227] transition-colors cursor-pointer group">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-[#C9A227]/20 flex items-center justify-center">
                                                <Settings className="w-6 h-6 text-[#C9A227]" />
                                            </div>
                                            <div>
                                                <h3 className="text-white font-semibold">
                                                    Admin Dashboard
                                                </h3>
                                                <p className="text-gray-400 text-sm">
                                                    Manage properties
                                                </p>
                                            </div>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-[#C9A227] group-hover:translate-x-1 transition-all" />
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
