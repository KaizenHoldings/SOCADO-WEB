import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TABLE IF NOT EXISTS "stores_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "store_amenities_id" integer
  );

  CREATE TABLE IF NOT EXISTS "store_amenities" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar NOT NULL,
    "icon_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "store_amenities_id" integer;
  DO $$ BEGIN
    ALTER TABLE "stores_rels" ADD CONSTRAINT "stores_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."stores"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$;
  DO $$ BEGIN
    ALTER TABLE "stores_rels" ADD CONSTRAINT "stores_rels_store_amenities_fk" FOREIGN KEY ("store_amenities_id") REFERENCES "public"."store_amenities"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$;
  DO $$ BEGIN
    ALTER TABLE "store_amenities" ADD CONSTRAINT "store_amenities_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$;
  CREATE INDEX IF NOT EXISTS "stores_rels_order_idx" ON "stores_rels" USING btree ("order");
  CREATE INDEX IF NOT EXISTS "stores_rels_parent_idx" ON "stores_rels" USING btree ("parent_id");
  CREATE INDEX IF NOT EXISTS "stores_rels_path_idx" ON "stores_rels" USING btree ("path");
  CREATE INDEX IF NOT EXISTS "stores_rels_store_amenities_id_idx" ON "stores_rels" USING btree ("store_amenities_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "store_amenities_name_idx" ON "store_amenities" USING btree ("name");
  CREATE INDEX IF NOT EXISTS "store_amenities_icon_idx" ON "store_amenities" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "store_amenities_updated_at_idx" ON "store_amenities" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "store_amenities_created_at_idx" ON "store_amenities" USING btree ("created_at");
  DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_store_amenities_fk" FOREIGN KEY ("store_amenities_id") REFERENCES "public"."store_amenities"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END $$;
  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_store_amenities_id_idx" ON "payload_locked_documents_rels" USING btree ("store_amenities_id");

  INSERT INTO "store_amenities" ("name") VALUES ('Workclub')
  ON CONFLICT ("name") DO NOTHING;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "store_amenities_id";
  DROP TABLE IF EXISTS "stores_rels";
  DROP TABLE IF EXISTS "store_amenities";`)
}
