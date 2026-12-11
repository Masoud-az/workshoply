DROP INDEX "app"."workshops_public_schedule_idx";--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD COLUMN "starts_at" timestamp with time zone NOT NULL;--> statement-breakpoint
ALTER TABLE "app"."workshops" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
CREATE INDEX "workshops_public_schedule_idx" ON "app"."workshops" USING btree ("starts_at","id") WHERE "app"."workshops"."published" = true;--> statement-breakpoint
ALTER TABLE "app"."workshops" DROP COLUMN "startsAt";--> statement-breakpoint
ALTER TABLE "app"."workshops" DROP COLUMN "createdAt";