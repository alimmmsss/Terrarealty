import { z } from "zod";

// ============================================================================
// PROPERTY VALIDATION SCHEMAS
// ============================================================================

export const propertySchema = z.object({
    title: z
        .string()
        .min(5, "Title must be at least 5 characters")
        .max(255, "Title must be less than 255 characters"),
    description: z
        .string()
        .min(20, "Description must be at least 20 characters")
        .max(5000, "Description must be less than 5000 characters"),
    price: z
        .number()
        .positive("Price must be a positive number")
        .max(999999999, "Price is too high"),
    sqft: z
        .number()
        .int("Square footage must be a whole number")
        .positive("Square footage must be positive"),
    beds: z
        .number()
        .int("Bedrooms must be a whole number")
        .min(0, "Bedrooms cannot be negative")
        .max(50, "Too many bedrooms"),
    baths: z
        .number()
        .int("Bathrooms must be a whole number")
        .min(0, "Bathrooms cannot be negative")
        .max(50, "Too many bathrooms"),
    yearBuilt: z
        .number()
        .int()
        .min(1800, "Year built must be after 1800")
        .max(new Date().getFullYear() + 5, "Invalid year")
        .optional()
        .nullable(),
    lotSize: z.number().positive().optional().nullable(),
    address: z
        .string()
        .min(5, "Address must be at least 5 characters")
        .max(255, "Address is too long"),
    city: z
        .string()
        .min(2, "City must be at least 2 characters")
        .max(100, "City name is too long"),
    state: z
        .string()
        .min(2, "State must be at least 2 characters")
        .max(100, "State name is too long"),
    zipCode: z
        .string()
        .min(3, "Invalid zip code")
        .max(20, "Zip code is too long"),
    country: z.string().default("USA"),
    latitude: z.number().min(-90).max(90).optional().nullable(),
    longitude: z.number().min(-180).max(180).optional().nullable(),
    propertyType: z.enum(["SALE", "RENT"]),
    status: z.enum(["AVAILABLE", "PENDING", "SOLD", "RENTED"]),
    featured: z.boolean().default(false),
    isPublished: z.boolean().default(true),
    amenityIds: z.array(z.string().uuid()).optional(),
});

export type PropertySchemaType = z.infer<typeof propertySchema>;

// ============================================================================
// CONTACT FORM VALIDATION SCHEMA
// ============================================================================

export const contactFormSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name is too long"),
    email: z
        .string()
        .email("Please enter a valid email address"),
    phone: z
        .string()
        .regex(/^[\d\s\-\+\(\)]+$/, "Please enter a valid phone number")
        .optional()
        .or(z.literal("")),
    subject: z
        .string()
        .max(255, "Subject is too long")
        .optional(),
    message: z
        .string()
        .min(10, "Message must be at least 10 characters")
        .max(2000, "Message is too long"),
    propertyId: z.string().uuid().optional(),
});

export type ContactFormSchemaType = z.infer<typeof contactFormSchema>;

// ============================================================================
// SEARCH PARAMS VALIDATION SCHEMA
// ============================================================================

export const searchParamsSchema = z.object({
    query: z.string().optional(),
    minPrice: z.coerce.number().positive().optional(),
    maxPrice: z.coerce.number().positive().optional(),
    beds: z.coerce.number().int().min(0).optional(),
    baths: z.coerce.number().int().min(0).optional(),
    minSqft: z.coerce.number().positive().optional(),
    maxSqft: z.coerce.number().positive().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    propertyType: z.enum(["SALE", "RENT"]).optional(),
    status: z.enum(["AVAILABLE", "PENDING", "SOLD", "RENTED"]).optional(),
    amenities: z.string().optional(), // Comma-separated IDs
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(12),
    sortBy: z.enum(["price", "createdAt", "sqft"]).default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type SearchParamsSchemaType = z.infer<typeof searchParamsSchema>;

// ============================================================================
// USER VALIDATION SCHEMA
// ============================================================================

export const userProfileSchema = z.object({
    firstName: z
        .string()
        .min(1, "First name is required")
        .max(100, "First name is too long"),
    lastName: z
        .string()
        .min(1, "Last name is required")
        .max(100, "Last name is too long"),
    phone: z
        .string()
        .regex(/^[\d\s\-\+\(\)]+$/, "Please enter a valid phone number")
        .optional()
        .or(z.literal("")),
    bio: z
        .string()
        .max(1000, "Bio is too long")
        .optional(),
});

export type UserProfileSchemaType = z.infer<typeof userProfileSchema>;
