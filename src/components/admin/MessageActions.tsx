"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Check,
    Reply,
    Archive,
    Trash2,
    Loader2,
    Mail,
} from "lucide-react";
import { updateMessageStatus, deleteMessage } from "@/actions/admin";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface MessageActionsProps {
    messageId: string;
    currentStatus: string;
    senderEmail: string;
}

export function MessageActions({
    messageId,
    currentStatus,
    senderEmail,
}: MessageActionsProps) {
    const [isLoading, setIsLoading] = useState<string | null>(null);

    const handleStatusUpdate = async (
        status: "READ" | "REPLIED" | "ARCHIVED"
    ) => {
        setIsLoading(status);
        try {
            const result = await updateMessageStatus(messageId, status);
            if (result.success) {
                toast.success(`Message marked as ${status.toLowerCase()}`);
            } else {
                toast.error(result.error || "Failed to update status");
            }
        } catch (error) {
            toast.error("Failed to update status");
        } finally {
            setIsLoading(null);
        }
    };

    const handleDelete = async () => {
        setIsLoading("DELETE");
        try {
            const result = await deleteMessage(messageId);
            if (result.success) {
                toast.success("Message deleted");
            } else {
                toast.error(result.error || "Failed to delete message");
            }
        } catch (error) {
            toast.error("Failed to delete message");
        } finally {
            setIsLoading(null);
        }
    };

    const handleReply = () => {
        window.location.href = `mailto:${senderEmail}`;
        handleStatusUpdate("REPLIED");
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
            {currentStatus === "UNREAD" && (
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusUpdate("READ")}
                    disabled={isLoading !== null}
                    className="border-white/20 text-white hover:bg-white/10"
                >
                    {isLoading === "READ" ? (
                        <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                    ) : (
                        <Check className="w-4 h-4 mr-1" />
                    )}
                    Mark as Read
                </Button>
            )}

            <Button
                variant="outline"
                size="sm"
                onClick={handleReply}
                disabled={isLoading !== null}
                className="border-[#C9A227]/50 text-[#C9A227] hover:bg-[#C9A227]/10"
            >
                <Reply className="w-4 h-4 mr-1" />
                Reply
            </Button>

            {currentStatus !== "ARCHIVED" && (
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusUpdate("ARCHIVED")}
                    disabled={isLoading !== null}
                    className="border-white/20 text-white hover:bg-white/10"
                >
                    {isLoading === "ARCHIVED" ? (
                        <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                    ) : (
                        <Archive className="w-4 h-4 mr-1" />
                    )}
                    Archive
                </Button>
            )}

            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        variant="outline"
                        size="sm"
                        className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                    >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-[#1A1A1A] border-white/10">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-white">
                            Delete Message
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            Are you sure you want to delete this message? This action cannot
                            be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-transparent border-white/20 text-white hover:bg-white/10">
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            disabled={isLoading === "DELETE"}
                            className="bg-red-500 text-white hover:bg-red-600"
                        >
                            {isLoading === "DELETE" ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                <>
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete
                                </>
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
