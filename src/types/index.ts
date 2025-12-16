import type {
    User,
    Property,
    PropertyImage,
    Amenity,
    SavedProperty,
    Message,
} from "@/lib/db/schema";

// ============================================================================
// PROPERTY WITH RELATIONS
// ============================================================================

export type PropertyWithImages = Property & {
    images: PropertyImage[];
};

export type PropertyWithAgent = Property & {
    agent: User | null;
};

export type PropertyWithAmenities = Property & {
    propertyAmenities: {
        amenity: Amenity;
    }[];
};

export type PropertyFull = Property & {
    images: PropertyImage[];
    agent: User | null;
    propertyAmenities: {
        amenity: Amenity;
    }[];
};

// ============================================================================
// SEARCH AND FILTER TYPES
// ============================================================================

export type PropertyStatus = "AVAILABLE" | "PENDING" | "SOLD" | "RENTED";
export type PropertyType = "SALE" | "RENT";
export type UserRole = "ADMIN" | "AGENT" | "BUYER";
export type MessageStatus = "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";

export interface PropertySearchParams {
    query?: string;
    minPrice?: number;
    maxPrice?: number;
    beds?: number;
    baths?: number;
    minSqft?: number;
    maxSqft?: number;
    city?: string;
    state?: string;
    propertyType?: PropertyType;
    status?: PropertyStatus;
    amenities?: string[];
    page?: number;
    limit?: number;
    sortBy?: "price" | "createdAt" | "sqft";
    sortOrder?: "asc" | "desc";
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasMore: boolean;
}

// ============================================================================
// FORM TYPES
// ============================================================================

export interface ContactFormData {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
    propertyId?: string;
}

export interface PropertyFormData {
    title: string;
    description: string;
    price: number;
    sqft: number;
    beds: number;
    baths: number;
    yearBuilt?: number;
    lotSize?: number;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    propertyType: PropertyType;
    status: PropertyStatus;
    featured?: boolean;
    isPublished?: boolean;
    amenityIds?: string[];
    images?: File[];
}

// ============================================================================
// RE-EXPORTS
// ============================================================================

export type {
    User,
    Property,
    PropertyImage,
    Amenity,
    SavedProperty,
    Message,
};
