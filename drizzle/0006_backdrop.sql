ALTER TABLE "films" ADD COLUMN "backdrop_tmdb_url" text;--> statement-breakpoint
-- Libera a próxima coleta para buscar a imagem de cena dos filmes que já têm id no TMDB.
UPDATE "films" SET "tmdb_checked_at" = NULL WHERE "tmdb_id" IS NOT NULL;
