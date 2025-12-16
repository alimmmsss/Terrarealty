import { pgTable, pgEnum, uuid, varchar, text, integer, decimal, boolean, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ============================================================================
// ENUMS
// ============================================================================

export const userRoleEnum = pgEnum("user_role", ["ADMIN", "AGENT", "BUYER"]);
export const propertyStatusEnum = pgEnum("property_status", ["AVAILABLE", "PENDING", "SOLD", "RENTED"]);
export const propertyTypeEnum = pgEnum("property_type", ["SALE", "RENT"]);
export const messageStatusEnum = pgEnum("message_status", ["UNREAD", "READ", "REPLIED", "ARCHIVED"]);

// ============================================================================
// USER TABLE
// ============================================================================

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  clerkId: varchar("clerk_id", { length: 255 }).unique().notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  role: userRoleEnum("role").default("BUYER").notNull(),
  phone: varchar("phone", { length: 20 }),
  avatar: text("avatar"),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================================================
// PROPERTY TABLE
// ============================================================================

export const properties = pgTable("properties", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).unique().notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 12, scale: 2 }).notNull(),
  sqft: integer("sqft").notNull(),
  beds: integer("beds").notNull(),
  baths: integer("baths").notNull(),
  yearBuilt: integer("year_built"),
  lotSize: decimal("lot_size", { precision: 10, scale: 2 }),
  // Location fields
  address: varchar("address", { length: 255 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  zipCode: varchar("zip_code", { length: 20 }).notNull(),
  country: varchar("country", { length: 100 }).default("USA").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 7 }),
  longitude: decimal("longitude", { precision: 10, scale: 7 }),
  // Status and type
  status: propertyStatusEnum("status").default("AVAILABLE").notNull(),
  propertyType: propertyTypeEnum("property_type").default("SALE").notNull(),
  // Features
  featured: boolean("featured").default(false).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  // Agent relationship
  agentId: uuid("agent_id").references(() => users.id, { onDelete: "set null" }),
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================================================
// PROPERTY IMAGE TABLE (One-to-Many with Property)
// ============================================================================

export const propertyImages = pgTable("property_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  propertyId: uuid("property_id")
    .references(() => properties.id, { onDelete: "cascade" })
    .notNull(),
  url: text("url").notNull(),
  alt: varchar("alt", { length: 255 }),
  order: integer("order").default(0).notNull(),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================================================
// AMENITY TABLE
// ============================================================================

export const amenities = pgTable("amenities", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).unique().notNull(),
  icon: varchar("icon", { length: 50 }), // Lucide icon name
  category: varchar("category", { length: 50 }), // e.g., "Interior", "Exterior", "Community"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================================================
// PROPERTY AMENITY JUNCTION TABLE (Many-to-Many)
// ============================================================================

export const propertyAmenities = pgTable(
  "property_amenities",
  {
    propertyId: uuid("property_id")
      .references(() => properties.id, { onDelete: "cascade" })
      .notNull(),
    amenityId: uuid("amenity_id")
      .references(() => amenities.id, { onDelete: "cascade" })
      .notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.propertyId, table.amenityId] }),
  })
);

// ============================================================================
// SAVED PROPERTY TABLE (User's Favorites)
// ============================================================================

export const savedProperties = pgTable(
  "saved_properties",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    propertyId: uuid("property_id")
      .references(() => properties.id, { onDelete: "cascade" })
      .notNull(),
    savedAt: timestamp("saved_at").defaultNow().notNull(),
  }
);

// ============================================================================
// MESSAGE TABLE (Contact Form Submissions)
// ============================================================================

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  propertyId: uuid("property_id")
    .references(() => properties.id, { onDelete: "cascade" }),
  // Sender info (may or may not be a registered user)
  senderName: varchar("sender_name", { length: 100 }).notNull(),
  senderEmail: varchar("sender_email", { length: 255 }).notNull(),
  senderPhone: varchar("sender_phone", { length: 20 }),
  // Message content
  subject: varchar("subject", { length: 255 }),
  content: text("content").notNull(),
  // Status tracking
  status: messageStatusEnum("status").default("UNREAD").notNull(),
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  readAt: timestamp("read_at"),
});

// ============================================================================
// RELATIONS
// ============================================================================

// User relations
export const usersRelations = relations(users, ({ many }) => ({
  properties: many(properties),
  savedProperties: many(savedProperties),
}));

// Property relations
export const propertiesRelations = relations(properties, ({ one, many }) => ({
  agent: one(users, {
    fields: [properties.agentId],
    references: [users.id],
  }),
  images: many(propertyImages),
  propertyAmenities: many(propertyAmenities),
  savedBy: many(savedProperties),
  messages: many(messages),
}));

// Property Image relations
export const propertyImagesRelations = relations(propertyImages, ({ one }) => ({
  property: one(properties, {
    fields: [propertyImages.propertyId],
    references: [properties.id],
  }),
}));

// Amenity relations
export const amenitiesRelations = relations(amenities, ({ many }) => ({
  propertyAmenities: many(propertyAmenities),
}));

// Property Amenity junction relations
export const propertyAmenitiesRelations = relations(propertyAmenities, ({ one }) => ({
  property: one(properties, {
    fields: [propertyAmenities.propertyId],
    references: [properties.id],
  }),
  amenity: one(amenities, {
    fields: [propertyAmenities.amenityId],
    references: [amenities.id],
  }),
}));

// Saved Property relations
export const savedPropertiesRelations = relations(savedProperties, ({ one }) => ({
  user: one(users, {
    fields: [savedProperties.userId],
    references: [users.id],
  }),
  property: one(properties, {
    fields: [savedProperties.propertyId],
    references: [properties.id],
  }),
}));

// Message relations
export const messagesRelations = relations(messages, ({ one }) => ({
  property: one(properties, {
    fields: [messages.propertyId],
    references: [properties.id],
  }),
}));

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Property = typeof properties.$inferSelect;
export type NewProperty = typeof properties.$inferInsert;

export type PropertyImage = typeof propertyImages.$inferSelect;
export type NewPropertyImage = typeof propertyImages.$inferInsert;

export type Amenity = typeof amenities.$inferSelect;
export type NewAmenity = typeof amenities.$inferInsert;

export type SavedProperty = typeof savedProperties.$inferSelect;
export type NewSavedProperty = typeof savedProperties.$inferInsert;

export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;
