"use server";

import { db } from "@/lib/db";
import { messages } from "@/lib/db/schema";
import { revalidatePath } from "next/cache";

/**
 * Send a contact message (general or property-specific)
 */
export async function sendContactMessage(data: {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
    propertyId?: string;
}) {
    try {
        const [newMessage] = await db
            .insert(messages)
            .values({
                senderName: data.name,
                senderEmail: data.email,
                senderPhone: data.phone || null,
                subject: data.subject || null,
                content: data.message,
                propertyId: data.propertyId || null,
                status: "UNREAD",
            })
            .returning();

        revalidatePath("/admin/messages");

        return { success: true, messageId: newMessage.id };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to send message" };
    }
}
