import { integer, foreignKey, smallint } from "drizzle-orm/gel-core";
import {
  varchar,
  smallserial,
  boolean,
  pgTable,
  text,
  uuid,
} from "drizzle-orm/pg-core";

export const UserTable = pgTable("UserTable", {
  user_id: smallserial().primaryKey(),
  name: varchar({ length: 256 }).notNull(),
  first_name: varchar({ length: 256 }).notNull(),
  phone: varchar({ length: 256 }).notNull(),
  email: varchar({ length: 256 }).notNull(),
  password: varchar({ length: 256 }).notNull(),
});

export const ActivityTable = pgTable("ActivityTable", {
  activity_id: smallserial().primaryKey(),
  name: varchar({ length: 256 }).notNull(),
  description: varchar({ length: 256 }).notNull(),
});

export const TimeTable = pgTable("TimeTable", {
  time_id: smallserial().primaryKey(),
  heure: varchar({ length: 256 }).notNull(),
  activity: smallserial()
    .notNull()
    .references(() => ActivityTable.activity_id),
  user_needed: smallserial().notNull(),
});

export const AssignementTable = pgTable("AssignementTable", {
  assignement_id: smallserial().primaryKey(),
  time_slot: smallserial()
    .notNull()
    .references(() => TimeTable.time_id),
  user_assigned: smallserial()
    .notNull()
    .references(() => UserTable.user_id),
});
