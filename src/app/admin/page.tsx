import { Metadata } from "next";
import Link from "next/link";
import { getDashboardStats, getAdminProperties, getAdminMessages } from "@/actions/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import {
    Building2,
    MessageSquare,
    TrendingUp,
    Mail,
    Plus,
    ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Admin Dashboard",
    description: "Terra Realty Admin Dashboard",
};

export default async function AdminDashboardPage() {
    const [stats, properties, messages] = await Promise.all([
        getDashboardStats(),
        getAdminProperties(),
        getAdminMessages(),
    ]);

    const recentProperties = properties.slice(0, 5);
    const recentMessages = messages.slice(0, 5);

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
                    <p className="text-gray-400 mt-1">
                        Welcome back! Here&apos;s what&apos;s happening with your properties.
                    </p>
                </div>
                <Link href="/admin/properties/new">
                    <Button className="btn-gold">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Property
                    </Button>
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Total Properties</p>
                                <p className="text-3xl font-bold text-white mt-1">
                                    {stats.totalProperties}
                                </p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                <Building2 className="w-6 h-6 text-[#C9A227]" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Available</p>
                                <p className="text-3xl font-bold text-white mt-1">
                                    {stats.availableProperties}
                                </p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-green-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Total Messages</p>
                                <p className="text-3xl font-bold text-white mt-1">
                                    {stats.totalMessages}
                                </p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                                <MessageSquare className="w-6 h-6 text-blue-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Unread Messages</p>
                                <p className="text-3xl font-bold text-white mt-1">
                                    {stats.unreadMessages}
                                </p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                                <Mail className="w-6 h-6 text-orange-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Properties */}
                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-white">Recent Properties</CardTitle>
                        <Link href="/admin/properties">
                            <Button variant="ghost" size="sm" className="text-[#C9A227]">
                                View All
                                <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentProperties.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">
                                No properties yet. Add your first property!
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {recentProperties.map((property) => (
                                    <div
                                        key={property.id}
                                        className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                                    >
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white font-medium truncate">
                                                {property.title}
                                            </p>
                                            <p className="text-gray-400 text-sm">
                                                {property.city}, {property.state}
                                            </p>
                                        </div>
                                        <div className="text-right ml-4">
                                            <p className="text-[#C9A227] font-semibold">
                                                {formatPrice(property.price)}
                                            </p>
                                            <Badge
                                                variant="outline"
                                                className={
                                                    property.status === "AVAILABLE"
                                                        ? "border-green-500/50 text-green-400"
                                                        : "border-gray-500/50 text-gray-400"
                                                }
                                            >
                                                {property.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Recent Messages */}
                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-white">Recent Messages</CardTitle>
                        <Link href="/admin/messages">
                            <Button variant="ghost" size="sm" className="text-[#C9A227]">
                                View All
                                <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentMessages.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">
                                No messages yet.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {recentMessages.map(({ message, property }) => (
                                    <div
                                        key={message.id}
                                        className="py-3 border-b border-white/5 last:border-0"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white font-medium truncate flex items-center gap-2">
                                                    {message.senderName}
                                                    {message.status === "UNREAD" && (
                                                        <span className="w-2 h-2 rounded-full bg-[#C9A227]" />
                                                    )}
                                                </p>
                                                <p className="text-gray-400 text-sm truncate">
                                                    {message.content}
                                                </p>
                                                {property && (
                                                    <p className="text-gray-500 text-xs mt-1">
                                                        Re: {property.title}
                                                    </p>
                                                )}
                                            </div>
                                            <Badge
                                                variant="outline"
                                                className={
                                                    message.status === "UNREAD"
                                                        ? "border-[#C9A227]/50 text-[#C9A227]"
                                                        : "border-gray-500/50 text-gray-400"
                                                }
                                            >
                                                {message.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
