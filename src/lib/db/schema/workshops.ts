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

export const appSchema = pgSchema("app");

export const workshops = appSchema.table(
  "workshops",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`uuidv7()`),
    slug: varchar("slug", { length: 80 }).notNull().unique(),
    title: varchar("title", { length: 120 }).notNull(),
    description: text("description").default(""),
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
      "workshops_capacity_range",
      sql`${table.capacity} between 1 and 1000`,
    ),
    check(
      "workshops_available_range",
      sql`${table.available} between 0 and ${table.capacity}`,
    ),
    index("workshops_public_schedule_idx")
      .on(table.startsAt, table.id)
      .where(sql`${table.published} = true`),
  ],
);

export type Workshop = typeof workshops.$inferSelect;
export type NewWorkshop = typeof workshops.$inferInsert;
