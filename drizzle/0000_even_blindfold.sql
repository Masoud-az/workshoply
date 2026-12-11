CREATE SCHEMA "app";
--> statement-breakpoint
CREATE TABLE "app"."workshops" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
	"slug" varchar(80) NOT NULL,
	"title" varchar(120) NOT NULL,
	"description" text DEFAULT '',
	"capacity" integer NOT NULL,
	"available" integer NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"startsAt" timestamp with time zone NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workshops_slug_unique" UNIQUE("slug"),
	CONSTRAINT "workshops_slug_format" CHECK ("app"."workshops"."slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
	CONSTRAINT "workshops_title_length" CHECK (char_length(btrim("app"."workshops"."title")) between 1 and 120),
	CONSTRAINT "workshops_capacity_range" CHECK ("app"."workshops"."capacity" between 1 and 1000),
	CONSTRAINT "workshops_available_range" CHECK ("app"."workshops"."available" between 0 and "app"."workshops"."capacity")
);
--> statement-breakpoint
CREATE INDEX "workshops_public_schedule_idx" ON "app"."workshops" USING btree ("startsAt","id") WHERE "app"."workshops"."published" = true;