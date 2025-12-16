import { neon } from "@neondatabase/serverless";
import { drizzle, NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Check if DATABASE_URL is available
const databaseUrl = process.env.DATABASE_URL;

// Create the database instance type
type Database = NeonHttpDatabase<typeof schema>;

// Create a placeholder for the database instance
let db: Database;
let sql: ReturnType<typeof neon> | null = null;

if (databaseUrl) {
    try {
        // Create the Neon client
        sql = neon(databaseUrl);
        // Create the Drizzle instance with schema
        db = drizzle(sql, { schema });
    } catch {
        // If initialization fails, create a mock db that will fail gracefully
        sql = neon("postgresql://mock:mock@localhost/mock");
        db = drizzle(sql, { schema });
    }
} else {
    // DATABASE_URL not set - create a mock connection that will fail gracefully
    const mockSql = neon("postgresql://mock:mock@localhost/mock");
    db = drizzle(mockSql, { schema });
}

export { db, sql };
export type { Database };

