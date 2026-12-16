import {
  boolean,
  date,
  doublePrecision,
  index,
  integer,
  pgEnum,
  pgTable,
  real,
  serial,
  text,
  time,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/** Quão específico é o link de ingresso: sessão exata > filme no cinema > site do cinema. */
export const linkLevel = pgEnum("link_level", ["session", "film", "cinema"]);

export const cinemas = pgTable("cinemas", {
  /** Slug estável usado pelo front (ex.: "belas"). */
  id: text("id").primaryKey(),
  /** Cidade ("sp", "recife"). */
  city: text("city").notNull().default("sp"),
  name: text("name").notNull(),
  short: text("short").notNull(),
  bairro: text("bairro").notNull(),
  addr: text("addr").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  tag: text("tag").notNull(),
  fullPrice: integer("full_price").notNull(),
  labelSide: integer("label_side").notNull(),
  website: text("website"),
}).enableRLS();

export const films = pgTable(
  "films",
  {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    /** Título normalizado (sem acentos, minúsculo) para casar o mesmo filme entre cinemas. */
    titleKey: text("title_key").notNull(),
    country: text("country"),
    year: integer("year"),
    minutes: integer("minutes"),
    rating: text("rating"),
    language: text("language"),
    genre: text("genre"),
    /** URL do cartaz publicado pelo cinema de origem. Só vale quando o TMDB não conhece o filme. */
    posterUrl: text("poster_url"),
    /** URL do cartaz no TMDB. Tem prioridade sobre `poster_url` (veja `db-repository.ts`). */
    posterTmdbUrl: text("poster_tmdb_url"),
    /** Imagem de cena (horizontal) do filme no TMDB, usada nos destaques da página inicial. */
    backdropTmdbUrl: text("backdrop_tmdb_url"),
    /** Id do filme no TMDB (usado para buscar cartaz e metadados quando faltam). */
    tmdbId: integer("tmdb_id"),
    /** Última consulta ao TMDB, com ou sem sucesso (evita repetir buscas sem resultado). */
    tmdbCheckedAt: timestamp("tmdb_checked_at", { withTimezone: true }),
    /** Sinopse em português, do TMDB. */
    synopsis: text("synopsis"),
    /** Direção (nomes separados por vírgula), do TMDB. */
    director: text("director"),
    /** Nota média dos usuários do TMDB (0 a 10) e quantos votos a compõem. */
    tmdbScore: real("tmdb_score"),
    tmdbVotes: integer("tmdb_votes"),
  },
  (t) => [uniqueIndex("films_title_key_idx").on(t.titleKey)],
).enableRLS();

export const sessions = pgTable(
  "sessions",
  {
    id: serial("id").primaryKey(),
    cinemaId: text("cinema_id")
      .notNull()
      .references(() => cinemas.id),
    filmId: integer("film_id")
      .notNull()
      .references(() => films.id),
    day: date("day").notNull(),
    startsAt: time("starts_at").notNull(),
    room: text("room"),
    /** Link mais específico disponível para essa sessão. */
    ticketUrl: text("ticket_url"),
    linkLevel: linkLevel("link_level").notNull().default("cinema"),
    scrapedAt: timestamp("scraped_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("sessions_unique_idx").on(t.cinemaId, t.filmId, t.day, t.startsAt, t.room),
    index("sessions_day_idx").on(t.day),
  ],
).enableRLS();

export const scrapeRuns = pgTable("scrape_runs", {
  id: serial("id").primaryKey(),
  cinemaId: text("cinema_id")
    .notNull()
    .references(() => cinemas.id),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
  ok: boolean("ok").notNull().default(false),
  sessionsFound: integer("sessions_found").notNull().default(0),
  error: text("error"),
}).enableRLS();
