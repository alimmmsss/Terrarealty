"use server";

import { db } from "@/lib/db";
import { properties, propertyImages, users, propertyAmenities, amenities } from "@/lib/db/schema";
import { eq, and, gte, lte, ilike, or, desc, asc, sql, SQL } from "drizzle-orm";
import type { PropertySearchParams, PaginatedResponse, PropertyWithImages, PropertyFull, Amenity } from "@/types";

/**
 * Get properties with filtering, pagination, and sorting
 */
import { MOCK_PROPERTIES } from "@/lib/mock-data";

/**
 * Get properties with filtering, pagination, and sorting
 */
export async function getProperties(
    params: PropertySearchParams = {}
): Promise<PaginatedResponse<PropertyWithImages>> {
    const {
        query,
        minPrice,
        maxPrice,
        beds,
        baths,
        minSqft,
        maxSqft,
        city,
        state,
        propertyType,
        status = "AVAILABLE",
        page = 1,
        limit = 12,
        sortBy = "createdAt",
        sortOrder = "desc",
    } = params;

    // Build where conditions
    const conditions: SQL[] = [];

    // Only show published properties
    conditions.push(eq(properties.isPublished, true));

    // Status filter
    if (status) {
        conditions.push(eq(properties.status, status));
    }

    // Search query (title, description, address, city)
    if (query) {
        conditions.push(
            or(
                ilike(properties.title, `%${query}%`),
                ilike(properties.description, `%${query}%`),
                ilike(properties.address, `%${query}%`),
                ilike(properties.city, `%${query}%`)
            )!
        );
    }

    // Price range
    if (minPrice) {
        conditions.push(gte(properties.price, minPrice.toString()));
    }
    if (maxPrice) {
        conditions.push(lte(properties.price, maxPrice.toString()));
    }

    // Beds and baths
    if (beds) {
        conditions.push(gte(properties.beds, beds));
    }
    if (baths) {
        conditions.push(gte(properties.baths, baths));
    }

    // Square footage
    if (minSqft) {
        conditions.push(gte(properties.sqft, minSqft));
    }
    if (maxSqft) {
        conditions.push(lte(properties.sqft, maxSqft));
    }

    // Location filters
    if (city) {
        conditions.push(ilike(properties.city, `%${city}%`));
    }
    if (state) {
        conditions.push(ilike(properties.state, `%${state}%`));
    }

    // Property type
    if (propertyType) {
        conditions.push(eq(properties.propertyType, propertyType));
    }

    // Calculate offset
    const offset = (page - 1) * limit;

    // Build sort order
    const orderByColumn = {
        price: properties.price,
        createdAt: properties.createdAt,
        sqft: properties.sqft,
    }[sortBy] || properties.createdAt;

    const orderDirection = sortOrder === "asc" ? asc : desc;

    try {
        // Get total count
        const countResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(properties)
            .where(and(...conditions));

        const total = Number(countResult[0]?.count || 0);

        // FALLBACK: If no properties in DB, return MOCK_PROPERTIES
        if (total === 0) {
            const start = (page - 1) * limit;
            const end = start + limit;
            const mockItems = MOCK_PROPERTIES.slice(start, end);

            return {
                items: mockItems,
                total: MOCK_PROPERTIES.length,
                page,
                limit,
                totalPages: Math.ceil(MOCK_PROPERTIES.length / limit),
                hasMore: page < Math.ceil(MOCK_PROPERTIES.length / limit),
            };
        }

        // Get properties with images
        const propertiesResult = await db
            .select()
            .from(properties)
            .where(and(...conditions))
            .orderBy(orderDirection(orderByColumn))
            .limit(limit)
            .offset(offset);

        // Get images for each property
        const propertyIds = propertiesResult.map((p) => p.id);

        const imagesResult = propertyIds.length > 0
            ? await db
                .select()
                .from(propertyImages)
                .where(sql`${propertyImages.propertyId} IN ${propertyIds}`)
                .orderBy(propertyImages.order)
            : [];

        // Combine properties with their images
        const propertiesWithImages: PropertyWithImages[] = propertiesResult.map((property) => ({
            ...property,
            images: imagesResult.filter((img) => img.propertyId === property.id),
        }));

        const totalPages = Math.ceil(total / limit);

        return {
            items: propertiesWithImages,
            total,
            page,
            limit,
            totalPages,
            hasMore: page < totalPages,
        };
    } catch {
        // Fallback to mocks on error (silent)
        // Fallback to mocks on error
        const start = (page - 1) * limit;
        const end = start + limit;
        const mockItems = MOCK_PROPERTIES.slice(start, end);

        return {
            items: mockItems,
            total: MOCK_PROPERTIES.length,
            page,
            limit,
            totalPages: Math.ceil(MOCK_PROPERTIES.length / limit),
            hasMore: page < Math.ceil(MOCK_PROPERTIES.length / limit),
        };
    }
}

/**
 * Get featured properties for homepage
 */
export async function getFeaturedProperties(limit = 6): Promise<PropertyWithImages[]> {
    try {
        const featuredProperties = await db
            .select()
            .from(properties)
            .where(
                and(
                    eq(properties.featured, true),
                    eq(properties.isPublished, true),
                    eq(properties.status, "AVAILABLE")
                )
            )
            .orderBy(desc(properties.createdAt))
            .limit(limit);

        if (featuredProperties.length === 0) {
            return MOCK_PROPERTIES.filter(p => p.featured).slice(0, limit);
        }

        const propertyIds = featuredProperties.map((p) => p.id);

        const imagesResult = propertyIds.length > 0
            ? await db
                .select()
                .from(propertyImages)
                .where(sql`${propertyImages.propertyId} IN ${propertyIds}`)
                .orderBy(propertyImages.order)
            : [];

        return featuredProperties.map((property) => ({
            ...property,
            images: imagesResult.filter((img) => img.propertyId === property.id),
        }));
    } catch {
        // Fallback to mocks on error (silent)
        return MOCK_PROPERTIES.filter(p => p.featured).slice(0, limit);
    }
}

/**
 * Get a single property by slug
 */
export async function getPropertyBySlug(slug: string): Promise<PropertyFull | null> {
    try {
        const [property] = await db
            .select()
            .from(properties)
            .where(eq(properties.slug, slug))
            .limit(1);

        if (!property) {
            // FALLBACK: Check mocks
            const mock = MOCK_PROPERTIES.find(p => p.slug === slug);
            if (!mock) return null;
            // Return mock with required PropertyFull fields
            return {
                ...mock,
                agent: null,
                propertyAmenities: [],
            };
        }

        // Get images
        const images = await db
            .select()
            .from(propertyImages)
            .where(eq(propertyImages.propertyId, property.id))
            .orderBy(propertyImages.order);

        // Get agent
        const agent = property.agentId
            ? (await db.select().from(users).where(eq(users.id, property.agentId)).limit(1))[0]
            : null;

        // Get amenities
        const propertyAmenitiesResult = await db
            .select({
                amenity: amenities,
            })
            .from(propertyAmenities)
            .innerJoin(amenities, eq(propertyAmenities.amenityId, amenities.id))
            .where(eq(propertyAmenities.propertyId, property.id));

        return {
            ...property,
            images,
            agent,
            propertyAmenities: propertyAmenitiesResult,
        };
    } catch {
        // Fallback to mocks on error
        const mock = MOCK_PROPERTIES.find(p => p.slug === slug);
        if (!mock) return null;
        return {
            ...mock,
            agent: null,
            propertyAmenities: [],
        };
    }
}

/**
 * Get all available amenities
 */
export async function getAmenities() {
    try {
        return await db.select().from(amenities).orderBy(amenities.name);
    } catch {
        // Silent fallback
        return [];
    }
}

/**
 * Get unique cities for filter dropdown
 */
export async function getUniqueCities(): Promise<string[]> {
    try {
        const result = await db
            .selectDistinct({ city: properties.city })
            .from(properties)
            .where(eq(properties.isPublished, true))
            .orderBy(properties.city);

        return result.map((r) => r.city);
    } catch {
        // Silent fallback
        return [];
    }
}
