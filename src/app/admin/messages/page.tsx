import { Metadata } from "next";
import Link from "next/link";
import { getAdminMessages } from "@/actions/admin";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Mail, Phone, Building2, Calendar } from "lucide-react";
import { MessageActions } from "@/components/admin/MessageActions";

export const metadata: Metadata = {
    title: "Messages",
    description: "View and manage contact messages",
};

function formatDate(date: Date) {
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    }).format(new Date(date));
}

export default async function AdminMessagesPage() {
    const messages = await getAdminMessages();

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Messages</h1>
                <p className="text-gray-400 mt-1">
                    View and manage contact form submissions
                </p>
            </div>

            {/* Messages List */}
            {messages.length === 0 ? (
                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardContent className="py-12 text-center">
                        <MessageSquare className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                        <p className="text-gray-400">No messages yet</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {messages.map(({ message, property }) => (
                        <Card
                            key={message.id}
                            className="bg-[#1A1A1A] border-white/10 overflow-hidden"
                        >
                            <CardContent className="p-0">
                                <div className="flex flex-col md:flex-row">
                                    {/* Status Indicator */}
                                    <div
                                        className={`w-full md:w-1 h-1 md:h-auto ${message.status === "UNREAD"
                                                ? "bg-[#C9A227]"
                                                : message.status === "READ"
                                                    ? "bg-blue-500"
                                                    : message.status === "REPLIED"
                                                        ? "bg-green-500"
                                                        : "bg-gray-500"
                                            }`}
                                    />

                                    <div className="flex-1 p-4 md:p-6">
                                        {/* Header */}
                                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-white font-semibold text-lg">
                                                        {message.senderName}
                                                    </h3>
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            message.status === "UNREAD"
                                                                ? "border-[#C9A227]/50 text-[#C9A227]"
                                                                : message.status === "REPLIED"
                                                                    ? "border-green-500/50 text-green-400"
                                                                    : "border-gray-500/50 text-gray-400"
                                                        }
                                                    >
                                                        {message.status}
                                                    </Badge>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                                    <a
                                                        href={`mailto:${message.senderEmail}`}
                                                        className="flex items-center gap-1 hover:text-[#C9A227]"
                                                    >
                                                        <Mail className="w-4 h-4" />
                                                        {message.senderEmail}
                                                    </a>
                                                    {message.senderPhone && (
                                                        <a
                                                            href={`tel:${message.senderPhone}`}
                                                            className="flex items-center gap-1 hover:text-[#C9A227]"
                                                        >
                                                            <Phone className="w-4 h-4" />
                                                            {message.senderPhone}
                                                        </a>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <Calendar className="w-4 h-4" />
                                                {formatDate(message.createdAt)}
                                            </div>
                                        </div>

                                        {/* Property Reference */}
                                        {property && (
                                            <Link
                                                href={`/property/${property.slug}`}
                                                target="_blank"
                                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors mb-4"
                                            >
                                                <Building2 className="w-4 h-4 text-[#C9A227]" />
                                                <span className="text-sm">
                                                    Re: {property.title}
                                                </span>
                                            </Link>
                                        )}

                                        {/* Message Content */}
                                        {message.subject && (
                                            <p className="text-white font-medium mb-2">
                                                {message.subject}
                                            </p>
                                        )}
                                        <p className="text-gray-300 whitespace-pre-line">
                                            {message.content}
                                        </p>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                                            <MessageActions
                                                messageId={message.id}
                                                currentStatus={message.status}
                                                senderEmail={message.senderEmail}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
