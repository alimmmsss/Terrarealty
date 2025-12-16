"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { users, savedProperties, properties, propertyImages } from "@/lib/db/schema";
import { eq, and, inArray, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import type { PropertyWithImages } from "@/types";

/**
 * Get or create user in database based on Clerk ID
 */
export async function getOrCreateUser(clerkId: string, email: string, firstName?: string, lastName?: string) {
    try {
        // Check if user exists
        const existingUser = await db.query.users.findFirst({
            where: eq(users.clerkId, clerkId),
        });

        if (existingUser) {
            return existingUser;
        }

        // Create new user
        const ADMIN_EMAIL = "fariarahman416@gmail.com";
        const role = email.toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "ADMIN" : "BUYER";

        const [newUser] = await db
            .insert(users)
            .values({
                clerkId,
                email,
                firstName: firstName || "",
                lastName: lastName || "",
                role,
            })
            .returning();

        return newUser;
    } catch {
        // Silent fallback
        return null;
    }
}

/**
 * Get current user from database
 */
export async function getCurrentUser() {
    const { userId } = await auth();

    if (!userId) {
        return null;
    }

    try {
        const user = await db.query.users.findFirst({
            where: eq(users.clerkId, userId),
        });

        return user || null;
    } catch {
        // Silent fallback
        return null;
    }
}

/**
 * Toggle save/unsave a property for the current user
 */
export async function toggleSaveProperty(propertyId: string) {
    const { userId } = await auth();

    if (!userId) {
        return { success: false, error: "Not authenticated" };
    }

    try {
        // Get user from database
        const user = await db.query.users.findFirst({
            where: eq(users.clerkId, userId),
        });

        if (!user) {
            return { success: false, error: "User not found" };
        }

        // Check if already saved
        const existingSave = await db.query.savedProperties.findFirst({
            where: and(
                eq(savedProperties.userId, user.id),
                eq(savedProperties.propertyId, propertyId)
            ),
        });

        if (existingSave) {
            // Unsave
            await db
                .delete(savedProperties)
                .where(eq(savedProperties.id, existingSave.id));

            revalidatePath("/saved");
            revalidatePath("/properties");

            return { success: true, saved: false };
        } else {
            // Save
            await db.insert(savedProperties).values({
                userId: user.id,
                propertyId,
            });

            revalidatePath("/saved");
            revalidatePath("/properties");

            return { success: true, saved: true };
        }
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to save property" };
    }
}

/**
 * Get saved properties for the current user
 */
export async function getSavedProperties(): Promise<PropertyWithImages[]> {
    const { userId } = await auth();

    if (!userId) {
        return [];
    }

    try {
        // Get user from database
        const user = await db.query.users.findFirst({
            where: eq(users.clerkId, userId),
        });

        if (!user) {
            return [];
        }

        // Get saved property IDs
        const saved = await db
            .select({ propertyId: savedProperties.propertyId })
            .from(savedProperties)
            .where(eq(savedProperties.userId, user.id))
            .orderBy(desc(savedProperties.savedAt));

        const propertyIds = saved.map((s) => s.propertyId);

        if (propertyIds.length === 0) {
            return [];
        }

        // Get properties
        const propertiesResult = await db
            .select()
            .from(properties)
            .where(inArray(properties.id, propertyIds));

        // Get images
        const imagesResult = await db
            .select()
            .from(propertyImages)
            .where(inArray(propertyImages.propertyId, propertyIds));

        // Combine
        return propertiesResult.map((property) => ({
            ...property,
            images: imagesResult.filter((img) => img.propertyId === property.id),
        }));
    } catch {
        // Silent fallback
        return [];
    }
}

/**
 * Get saved property IDs for the current user (for quick checks)
 */
export async function getSavedPropertyIds(): Promise<string[]> {
    const { userId } = await auth();

    if (!userId) {
        return [];
    }

    try {
        const user = await db.query.users.findFirst({
            where: eq(users.clerkId, userId),
        });

        if (!user) {
            return [];
        }

        const saved = await db
            .select({ propertyId: savedProperties.propertyId })
            .from(savedProperties)
            .where(eq(savedProperties.userId, user.id));

        return saved.map((s) => s.propertyId);
    } catch {
        // Silent fallback
        return [];
    }
}
