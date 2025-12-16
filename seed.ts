import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { users, properties, propertyImages, amenities, propertyAmenities } from "./src/lib/db/schema";

// Load environment variables
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

// Sample data
const sampleAmenities = [
    { name: "Swimming Pool", icon: "waves", category: "Outdoor" },
    { name: "Home Gym", icon: "dumbbell", category: "Interior" },
    { name: "Smart Home", icon: "cpu", category: "Technology" },
    { name: "Wine Cellar", icon: "wine", category: "Interior" },
    { name: "Home Theater", icon: "tv", category: "Interior" },
    { name: "Spa & Sauna", icon: "heart", category: "Wellness" },
    { name: "Tennis Court", icon: "circle", category: "Outdoor" },
    { name: "Guest House", icon: "home", category: "Outdoor" },
    { name: "Rooftop Terrace", icon: "sun", category: "Outdoor" },
    { name: "Parking Garage", icon: "car", category: "Outdoor" },
    { name: "Security System", icon: "shield", category: "Technology" },
    { name: "Central AC", icon: "snowflake", category: "Interior" },
];

const sampleProperties = [
    {
        title: "Oceanfront Villa with Private Beach",
        slug: "oceanfront-villa-private-beach",
        description: "Experience unparalleled luxury in this stunning oceanfront villa featuring floor-to-ceiling windows, a private beach access, and breathtaking sunset views. This architectural masterpiece includes a gourmet kitchen, infinity pool, and expansive outdoor entertaining areas.",
        price: "4500000",
        sqft: 6500,
        beds: 5,
        baths: 6,
        yearBuilt: 2022,
        lotSize: "1.2",
        address: "123 Ocean Drive",
        city: "Malibu",
        state: "California",
        zipCode: "90265",
        country: "USA",
        latitude: "34.0259",
        longitude: "-118.7798",
        status: "AVAILABLE" as const,
        propertyType: "SALE" as const,
        featured: true,
        isPublished: true,
        images: [
            { url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200", alt: "Oceanfront Villa Exterior", isPrimary: true },
            { url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200", alt: "Living Room", isPrimary: false },
            { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200", alt: "Pool Area", isPrimary: false },
        ],
        amenityNames: ["Swimming Pool", "Smart Home", "Home Theater", "Security System"],
    },
    {
        title: "Modern Hillside Estate",
        slug: "modern-hillside-estate",
        description: "Perched atop the Hollywood Hills, this contemporary estate offers panoramic city and ocean views. Features include a chef's kitchen, home theater, wine cellar, and resort-style pool with cabana.",
        price: "8750000",
        sqft: 9200,
        beds: 7,
        baths: 8,
        yearBuilt: 2021,
        lotSize: "2.5",
        address: "456 Hillcrest Drive",
        city: "Hollywood Hills",
        state: "California",
        zipCode: "90068",
        country: "USA",
        latitude: "34.1341",
        longitude: "-118.3215",
        status: "AVAILABLE" as const,
        propertyType: "SALE" as const,
        featured: true,
        isPublished: true,
        images: [
            { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200", alt: "Hillside Estate", isPrimary: true },
            { url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200", alt: "Interior View", isPrimary: false },
        ],
        amenityNames: ["Swimming Pool", "Home Gym", "Wine Cellar", "Home Theater", "Smart Home"],
    },
    {
        title: "Luxury Penthouse Downtown",
        slug: "luxury-penthouse-downtown",
        description: "The ultimate urban retreat in the heart of downtown. This full-floor penthouse features 360-degree views, private elevator access, and a wrap-around terrace perfect for entertaining.",
        price: "3200000",
        sqft: 4800,
        beds: 4,
        baths: 4,
        yearBuilt: 2023,
        lotSize: null,
        address: "789 Grand Avenue, PH1",
        city: "Los Angeles",
        state: "California",
        zipCode: "90017",
        country: "USA",
        latitude: "34.0522",
        longitude: "-118.2437",
        status: "AVAILABLE" as const,
        propertyType: "SALE" as const,
        featured: true,
        isPublished: true,
        images: [
            { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200", alt: "Penthouse", isPrimary: true },
            { url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200", alt: "Living Area", isPrimary: false },
        ],
        amenityNames: ["Home Gym", "Smart Home", "Rooftop Terrace", "Parking Garage"],
    },
    {
        title: "Mediterranean Estate with Vineyard",
        slug: "mediterranean-estate-vineyard",
        description: "A magnificent Mediterranean-style estate set on 5 acres with a private vineyard. Features include imported Italian marble, hand-painted ceilings, and a resort-style pool complex.",
        price: "12500000",
        sqft: 12000,
        beds: 8,
        baths: 10,
        yearBuilt: 2019,
        lotSize: "5.0",
        address: "1000 Estate Lane",
        city: "Beverly Hills",
        state: "California",
        zipCode: "90210",
        country: "USA",
        latitude: "34.0901",
        longitude: "-118.4065",
        status: "AVAILABLE" as const,
        propertyType: "SALE" as const,
        featured: true,
        isPublished: true,
        images: [
            { url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200", alt: "Mediterranean Estate", isPrimary: true },
        ],
        amenityNames: ["Swimming Pool", "Wine Cellar", "Tennis Court", "Guest House", "Spa & Sauna"],
    },
    {
        title: "Beachfront Contemporary Home",
        slug: "beachfront-contemporary-home",
        description: "Sleek contemporary design meets coastal living in this stunning beachfront property. Open floor plan with retractable walls blurs the line between indoor and outdoor living.",
        price: "6800000",
        sqft: 5500,
        beds: 5,
        baths: 5,
        yearBuilt: 2022,
        lotSize: "0.75",
        address: "234 Pacific Coast Highway",
        city: "Santa Monica",
        state: "California",
        zipCode: "90402",
        country: "USA",
        latitude: "34.0195",
        longitude: "-118.4912",
        status: "AVAILABLE" as const,
        propertyType: "SALE" as const,
        featured: false,
        isPublished: true,
        images: [
            { url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200", alt: "Beachfront Home", isPrimary: true },
        ],
        amenityNames: ["Swimming Pool", "Smart Home", "Security System", "Rooftop Terrace"],
    },
    {
        title: "Luxury Rental Condo",
        slug: "luxury-rental-condo-westwood",
        description: "Fully furnished luxury condo available for lease in prestigious Westwood. Walking distance to UCLA, featuring high-end finishes, concierge service, and stunning city views.",
        price: "8500",
        sqft: 1800,
        beds: 2,
        baths: 2,
        yearBuilt: 2020,
        lotSize: null,
        address: "500 Wilshire Blvd, #1201",
        city: "Westwood",
        state: "California",
        zipCode: "90024",
        country: "USA",
        latitude: "34.0635",
        longitude: "-118.4455",
        status: "AVAILABLE" as const,
        propertyType: "RENT" as const,
        featured: false,
        isPublished: true,
        images: [
            { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200", alt: "Luxury Condo", isPrimary: true },
        ],
        amenityNames: ["Home Gym", "Parking Garage", "Central AC"],
    },
];

async function seed() {
    console.log("🌱 Starting seed...");

    try {
        // Clear existing data
        console.log("Clearing existing data...");
        await db.delete(propertyAmenities);
        await db.delete(propertyImages);
        await db.delete(properties);
        await db.delete(amenities);

        // Insert amenities
        console.log("Inserting amenities...");
        const insertedAmenities = await db
            .insert(amenities)
            .values(sampleAmenities)
            .returning();

        console.log(`Inserted ${insertedAmenities.length} amenities`);

        // Create a map of amenity name to id
        const amenityMap = new Map(
            insertedAmenities.map((a) => [a.name, a.id])
        );

        // Insert properties
        console.log("Inserting properties...");
        for (const propertyData of sampleProperties) {
            const { images, amenityNames, ...property } = propertyData;

            // Insert property
            const [insertedProperty] = await db
                .insert(properties)
                .values(property)
                .returning();

            console.log(`Inserted property: ${insertedProperty.title}`);

            // Insert images
            if (images.length > 0) {
                await db.insert(propertyImages).values(
                    images.map((img, index) => ({
                        propertyId: insertedProperty.id,
                        url: img.url,
                        alt: img.alt,
                        order: index,
                        isPrimary: img.isPrimary,
                    }))
                );
            }

            // Insert property-amenity relations
            const amenityIds = amenityNames
                .map((name) => amenityMap.get(name))
                .filter((id): id is string => id !== undefined);

            if (amenityIds.length > 0) {
                await db.insert(propertyAmenities).values(
                    amenityIds.map((amenityId) => ({
                        propertyId: insertedProperty.id,
                        amenityId,
                    }))
                );
            }
        }

        console.log("✅ Seed completed successfully!");
    } catch (error) {
        console.error("❌ Seed failed:", error);
        throw error;
    }
}

seed();
