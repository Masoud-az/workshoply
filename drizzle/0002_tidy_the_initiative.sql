ALTER TABLE "app"."workshops" ADD COLUMN "category" text DEFAULT 'توسعه وب' NOT NULL;--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD COLUMN "level" text DEFAULT 'beginner' NOT NULL;--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD COLUMN "duration_hours" integer DEFAULT 3 NOT NULL;--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD COLUMN "cover_key" text DEFAULT 'web' NOT NULL;--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD CONSTRAINT "workshops_category_length" CHECK (char_length(btrim("app"."workshops"."category")) between 1 and 60);--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD CONSTRAINT "workshops_level_values" CHECK ("app"."workshops"."level" in ('beginner', 'intermediate'));--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD CONSTRAINT "workshops_duration_range" CHECK ("app"."workshops"."duration_hours" between 1 and 72);--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD CONSTRAINT "workshops_cover_values" CHECK ("app"."workshops"."cover_key" in ('web', 'data', 'security'));