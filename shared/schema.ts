import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name"),
  role: text("role").notNull().default("user"),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  lastLoginAt: timestamp("last_login_at"),
});

export const activityLogs = pgTable("activity_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  action: text("action").notNull(),
  appId: text("app_id"),
  route: text("route"),
  durationSeconds: integer("duration_seconds"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const featureAccess = pgTable("feature_access", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  appId: text("app_id").notNull(),
  enabled: boolean("enabled").notNull().default(false),
  grantedAt: timestamp("granted_at").defaultNow().notNull(),
  grantedBy: varchar("granted_by"),
});

export const appConfigs = pgTable("app_configs", {
  appId: text("app_id").primaryKey(),
  name: text("name").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  description: text("description").notNull().default(""),
  useCases: text("use_cases").notNull().default(""),
  pageUrl: text("page_url"),
  datasheetUrl: text("datasheet_url"),
  color: text("color").notNull().default("#2e5cbf"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  displayName: true,
  role: true,
  status: true,
});

export const insertActivityLogSchema = createInsertSchema(activityLogs).pick({
  userId: true,
  action: true,
  appId: true,
  route: true,
  durationSeconds: true,
  metadata: true,
});

export const insertFeatureAccessSchema = createInsertSchema(featureAccess).pick({
  userId: true,
  appId: true,
  enabled: true,
  grantedBy: true,
});

export const updateAppConfigSchema = z.object({
  name: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  useCases: z.string().optional(),
  pageUrl: z.string().nullable().optional(),
  datasheetUrl: z.string().nullable().optional(),
  color: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;
export type ActivityLog = typeof activityLogs.$inferSelect;
export type InsertFeatureAccess = z.infer<typeof insertFeatureAccessSchema>;
export type FeatureAccess = typeof featureAccess.$inferSelect;
export type AppConfig = typeof appConfigs.$inferSelect;
export type UpdateAppConfig = z.infer<typeof updateAppConfigSchema>;

export const loginSchema = z.object({
  username: z.string().min(1).email(),
  password: z.string().min(1),
});

export type LoginInput = z.infer<typeof loginSchema>;
