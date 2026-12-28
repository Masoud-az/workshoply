import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  pgSchema,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { workshopDocument } from "../search/persian-text";

export const appSchema = pgSchema("app");

export const workshops = appSchema.table(
  "workshops",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`uuidv7()`),
    slug: varchar("slug", { length: 80 }).notNull().unique(),
    title: varchar("title", { length: 120 }).notNull(),
    description: text("description").notNull().default(""),
    category: text("category").notNull().default("توسعه وب"),
    level: text("level", { enum: ["beginner", "intermediate"] })
      .notNull()
      .default("beginner"),
    durationHours: integer("duration_hours").notNull().default(3),
    coverKey: text("cover_key", { enum: ["web", "data", "security"] })
      .notNull()
      .default("web"),
    capacity: integer("capacity").notNull(),
    available: integer("available").notNull(),
    published: boolean("published").notNull().default(false),
    startsAt: timestamp("starts_at", {
      withTimezone: true,
      mode: "date",
    }).notNull(),
    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "date",
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      "workshops_slug_format",
      sql`${table.slug} ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`,
    ),
    check(
      "workshops_title_length",
      sql`char_length(btrim(${table.title})) between 1 and 120`,
    ),
    check(
      "workshops_category_length",
      sql`char_length(btrim(${table.category})) between 1 and 60`,
    ),
    check(
      "workshops_level_values",
      sql`${table.level} in ('beginner', 'intermediate')`,
    ),
    check(
      "workshops_duration_range",
      sql`${table.durationHours} between 1 and 72`,
    ),
    check(
      "workshops_cover_values",
      sql`${table.coverKey} in ('web', 'data', 'security')`,
    ),
    check(
      "workshops_capacity_range",
      sql`${table.capacity} between 1 and 1000`,
    ),
    check(
      "workshops_available_range",
      sql`${table.available} between 0 and ${table.capacity}`,
    ),
    index("workshops_search_gin")
      .using("gin", workshopDocument(table))
      .where(sql`${table.published} = true`),
    index("workshops_public_schedule_idx")
      .on(table.startsAt, table.id)
      .where(sql`${table.published} = true`),
  ],
);

export type Workshop = typeof workshops.$inferSelect;
export type NewWorkshop = typeof workshops.$inferInsert;
