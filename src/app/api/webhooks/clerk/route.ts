import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
    // Get the webhook secret from environment variables
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if (!WEBHOOK_SECRET) {
        throw new Error("Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env.local");
    }

    // Get the headers
    const headerPayload = await headers();
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    // If there are no headers, error out
    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response("Error occured -- no svix headers", {
            status: 400,
        });
    }

    // Get the body
    const payload = await req.json();
    const body = JSON.stringify(payload);

    // Create a new Svix instance with your secret.
    const wh = new Webhook(WEBHOOK_SECRET);

    let evt: WebhookEvent;

    // Verify the payload with the headers
    try {
        evt = wh.verify(body, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        }) as WebhookEvent;
    } catch (err) {
        // Silent - webhook verification failed
        return new Response("Error occured", {
            status: 400,
        });
    }

    const eventType = evt.type;

    // Handle user creation
    if (eventType === "user.created") {
        const { id, email_addresses, first_name, last_name, image_url } = evt.data;

        const primaryEmail = email_addresses[0]?.email_address;

        if (!primaryEmail) {
            return new Response("No email address", { status: 400 });
        }

        // Determine role based on email
        const ADMIN_EMAIL = "fariarahman416@gmail.com";
        const role = primaryEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "ADMIN" : "BUYER";

        try {
            await db.insert(users).values({
                clerkId: id,
                email: primaryEmail,
                firstName: first_name || "",
                lastName: last_name || "",
                avatar: image_url,
                role: role,
            });

            console.log(`User created: ${primaryEmail} with role ${role}`);
        } catch {
            // Silent fallback
            return new Response("Error creating user", { status: 500 });
        }
    }

    // Handle user update
    if (eventType === "user.updated") {
        const { id, email_addresses, first_name, last_name, image_url } = evt.data;

        const primaryEmail = email_addresses[0]?.email_address;

        try {
            await db
                .update(users)
                .set({
                    email: primaryEmail,
                    firstName: first_name || "",
                    lastName: last_name || "",
                    avatar: image_url,
                    updatedAt: new Date(),
                })
                .where(eq(users.clerkId, id));

            console.log(`User updated: ${primaryEmail}`);
        } catch {
            // Silent - user might not exist yet, create them
            // User might not exist yet, create them
            if (primaryEmail) {
                const ADMIN_EMAIL = "fariarahman416@gmail.com";
                const role = primaryEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "ADMIN" : "BUYER";

                await db.insert(users).values({
                    clerkId: id,
                    email: primaryEmail,
                    firstName: first_name || "",
                    lastName: last_name || "",
                    avatar: image_url,
                    role: role,
                });
            }
        }
    }

    // Handle user deletion
    if (eventType === "user.deleted") {
        const { id } = evt.data;

        if (id) {
            try {
                await db.delete(users).where(eq(users.clerkId, id));
                console.log(`User deleted: ${id}`);
            } catch {
                // Silent fallback
            }
        }
    }

    return new Response("", { status: 200 });
}
