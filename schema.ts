import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
  varchar,
} from "drizzle-orm/pg-core";

export const prompts = pgTable("prompts", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  title: varchar("title", { length: 180 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 60 }).notNull(),
  content: text("content").notNull(),
  tags: text("tags")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  accent: varchar("accent", { length: 30 }).notNull().default("lime"),
  uses: integer("uses").notNull().default(0),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const generatedPrompts = pgTable("generated_prompts", {
  id: serial("id").primaryKey(),
  clientId: varchar("client_id", { length: 80 }).notNull(),
  tool: varchar("tool", { length: 60 }).notNull().default("prompts"),
  goal: varchar("goal", { length: 180 }).notNull(),
  audience: varchar("audience", { length: 240 }).notNull().default(""),
  tone: varchar("tone", { length: 60 }).notNull().default("Cercano"),
  context: text("context").notNull(),
  result: text("result").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const promptSaves = pgTable(
  "prompt_saves",
  {
    id: serial("id").primaryKey(),
    clientId: varchar("client_id", { length: 80 }).notNull(),
    promptId: integer("prompt_id")
      .notNull()
      .references(() => prompts.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [unique("prompt_saves_client_prompt_unique").on(table.clientId, table.promptId)],
);

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 240 }).notNull().unique(),
  source: varchar("source", { length: 80 }).notNull().default("homepage"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
