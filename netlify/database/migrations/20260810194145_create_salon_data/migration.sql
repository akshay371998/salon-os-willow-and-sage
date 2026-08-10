CREATE TABLE "salon_data" (
	"id" serial PRIMARY KEY,
	"sync_code" text NOT NULL UNIQUE,
	"data" jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
