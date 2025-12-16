"use server";

import { db } from "@/lib/db";
import { properties, propertyImages, propertyAmenities, messages } from "@/lib/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { generateSlug } from "@/lib/utils";
import type { NewProperty, NewPropertyImage } from "@/lib/db/schema";

/**
 * Create a new property
 */
export async function createProperty(data: {
    title: string;
    description: string;
    price: string;
    sqft: number;
    beds: number;
    baths: number;
    yearBuilt?: number;
    lotSize?: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country?: string;
    propertyType: "SALE" | "RENT";
    status?: "AVAILABLE" | "PENDING" | "SOLD" | "RENTED";
    featured?: boolean;
    isPublished?: boolean;
    amenityIds?: string[];
}) {
    try {
        const slug = generateSlug(data.title);

        // Check if slug exists
        const existingProperty = await db.query.properties.findFirst({
            where: eq(properties.slug, slug),
        });

        const finalSlug = existingProperty
            ? `${slug}-${Date.now()}`
            : slug;

        const [property] = await db
            .insert(properties)
            .values({
                title: data.title,
                slug: finalSlug,
                description: data.description,
                price: data.price,
                sqft: data.sqft,
                beds: data.beds,
                baths: data.baths,
                yearBuilt: data.yearBuilt,
                lotSize: data.lotSize,
                address: data.address,
                city: data.city,
                state: data.state,
                zipCode: data.zipCode,
                country: data.country || "USA",
                propertyType: data.propertyType,
                status: data.status || "AVAILABLE",
                featured: data.featured || false,
                isPublished: data.isPublished ?? true,
            })
            .returning();

        // Add amenities if provided
        if (data.amenityIds && data.amenityIds.length > 0) {
            await db.insert(propertyAmenities).values(
                data.amenityIds.map((amenityId) => ({
                    propertyId: property.id,
                    amenityId,
                }))
            );
        }

        revalidatePath("/admin/properties");
        revalidatePath("/properties");
        revalidatePath("/");

        return { success: true, property };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to create property" };
    }
}

/**
 * Update an existing property
 */
export async function updateProperty(
    propertyId: string,
    data: Partial<{
        title: string;
        description: string;
        price: string;
        sqft: number;
        beds: number;
        baths: number;
        yearBuilt: number;
        lotSize: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        propertyType: "SALE" | "RENT";
        status: "AVAILABLE" | "PENDING" | "SOLD" | "RENTED";
        featured: boolean;
        isPublished: boolean;
        amenityIds: string[];
    }>
) {
    try {
        const updateData: Record<string, unknown> = { ...data, updatedAt: new Date() };

        // Remove amenityIds from the update data (handled separately)
        const { amenityIds, ...propertyData } = updateData as typeof updateData & { amenityIds?: string[] };

        // Update slug if title changed
        if (data.title) {
            const newSlug = generateSlug(data.title);
            const existingProperty = await db.query.properties.findFirst({
                where: eq(properties.slug, newSlug),
            });

            if (!existingProperty || existingProperty.id === propertyId) {
                (propertyData as Record<string, unknown>).slug = newSlug;
            } else {
                (propertyData as Record<string, unknown>).slug = `${newSlug}-${Date.now()}`;
            }
        }

        await db
            .update(properties)
            .set(propertyData as Record<string, unknown>)
            .where(eq(properties.id, propertyId));

        // Update amenities if provided
        if (amenityIds) {
            // Remove existing amenities
            await db
                .delete(propertyAmenities)
                .where(eq(propertyAmenities.propertyId, propertyId));

            // Add new amenities
            if (amenityIds.length > 0) {
                await db.insert(propertyAmenities).values(
                    amenityIds.map((amenityId) => ({
                        propertyId,
                        amenityId,
                    }))
                );
            }
        }

        revalidatePath("/admin/properties");
        revalidatePath("/properties");
        revalidatePath("/");

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to update property" };
    }
}

/**
 * Delete a property
 */
export async function deleteProperty(propertyId: string) {
    try {
        await db.delete(properties).where(eq(properties.id, propertyId));

        revalidatePath("/admin/properties");
        revalidatePath("/properties");
        revalidatePath("/");

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to delete property" };
    }
}

/**
 * Add images to a property
 */
export async function addPropertyImages(
    propertyId: string,
    images: { url: string; alt?: string; isPrimary?: boolean }[]
) {
    try {
        // Get current max order
        const existingImages = await db
            .select({ order: propertyImages.order })
            .from(propertyImages)
            .where(eq(propertyImages.propertyId, propertyId))
            .orderBy(desc(propertyImages.order))
            .limit(1);

        const startOrder = existingImages[0]?.order ?? -1;

        await db.insert(propertyImages).values(
            images.map((img, index) => ({
                propertyId,
                url: img.url,
                alt: img.alt,
                order: startOrder + index + 1,
                isPrimary: img.isPrimary || false,
            }))
        );

        revalidatePath("/admin/properties");
        revalidatePath(`/property/`);

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to add images" };
    }
}

/**
 * Delete a property image
 */
export async function deletePropertyImage(imageId: string) {
    try {
        await db.delete(propertyImages).where(eq(propertyImages.id, imageId));

        revalidatePath("/admin/properties");

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to delete image" };
    }
}

/**
 * Set primary image for a property
 */
export async function setPrimaryImage(propertyId: string, imageId: string) {
    try {
        // Remove primary from all images
        await db
            .update(propertyImages)
            .set({ isPrimary: false })
            .where(eq(propertyImages.propertyId, propertyId));

        // Set new primary
        await db
            .update(propertyImages)
            .set({ isPrimary: true })
            .where(eq(propertyImages.id, imageId));

        revalidatePath("/admin/properties");

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to set primary image" };
    }
}

/**
 * Get all properties for admin
 */
export async function getAdminProperties() {
    try {
        const result = await db
            .select()
            .from(properties)
            .orderBy(desc(properties.createdAt));

        // Get images for all properties
        const propertyIds = result.map((p) => p.id);
        const imagesResult = propertyIds.length > 0
            ? await db
                .select()
                .from(propertyImages)
                .where(sql`${propertyImages.propertyId} IN ${propertyIds}`)
            : [];

        return result.map((property) => ({
            ...property,
            images: imagesResult.filter((img) => img.propertyId === property.id),
        }));
    } catch {
        // Silent fallback
        return [];
    }
}

/**
 * Get all messages for admin
 */
export async function getAdminMessages() {
    try {
        const result = await db
            .select({
                message: messages,
                property: properties,
            })
            .from(messages)
            .leftJoin(properties, eq(messages.propertyId, properties.id))
            .orderBy(desc(messages.createdAt));

        return result;
    } catch {
        // Silent fallback
        return [];
    }
}

/**
 * Update message status
 */
export async function updateMessageStatus(
    messageId: string,
    status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED"
) {
    try {
        const updateData: Record<string, unknown> = { status };
        if (status === "READ") {
            updateData.readAt = new Date();
        }

        await db
            .update(messages)
            .set(updateData)
            .where(eq(messages.id, messageId));

        revalidatePath("/admin/messages");

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to update message status" };
    }
}

/**
 * Delete a message
 */
export async function deleteMessage(messageId: string) {
    try {
        await db.delete(messages).where(eq(messages.id, messageId));

        revalidatePath("/admin/messages");

        return { success: true };
    } catch {
        // Silent fallback
        return { success: false, error: "Failed to delete message" };
    }
}

/**
 * Get dashboard stats
 */
export async function getDashboardStats() {
    try {
        const [propertyCount] = await db
            .select({ count: sql<number>`count(*)` })
            .from(properties);

        const [availableCount] = await db
            .select({ count: sql<number>`count(*)` })
            .from(properties)
            .where(eq(properties.status, "AVAILABLE"));

        const [messageCount] = await db
            .select({ count: sql<number>`count(*)` })
            .from(messages);

        const [unreadCount] = await db
            .select({ count: sql<number>`count(*)` })
            .from(messages)
            .where(eq(messages.status, "UNREAD"));

        return {
            totalProperties: Number(propertyCount?.count || 0),
            availableProperties: Number(availableCount?.count || 0),
            totalMessages: Number(messageCount?.count || 0),
            unreadMessages: Number(unreadCount?.count || 0),
        };
    } catch {
        // Silent fallback
        return {
            totalProperties: 0,
            availableProperties: 0,
            totalMessages: 0,
            unreadMessages: 0,
        };
    }
}
