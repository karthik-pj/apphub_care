import { storage } from "./storage";
import { hashPassword } from "./auth";
import { db } from "./db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";

export async function seedDatabase() {
  const demoUser = await storage.getUserByUsername("demo@careflow.com");
  const hashed = await hashPassword("CareFlow2024!");

  if (!demoUser) {
    await storage.createUser({
      username: "demo@careflow.com",
      password: hashed,
      displayName: "Demo Admin",
      role: "admin",
      status: "active",
    });
    console.log("Seeded admin user: demo@careflow.com / CareFlow2024!");
  } else {
    await db
      .update(users)
      .set({ password: hashed, role: "admin", displayName: "Demo Admin", status: "active" })
      .where(eq(users.id, demoUser.id));
    console.log("Reset demo admin password and role");
  }
}
