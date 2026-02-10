import { storage } from "./storage";
import { hashPassword } from "./auth";

export async function seedDatabase() {
  const demoUser = await storage.getUserByUsername("demo@careflow.com");
  if (!demoUser) {
    const hashed = await hashPassword("CareFlow2024!");
    await storage.createUser({
      username: "demo@careflow.com",
      password: hashed,
      displayName: "Demo Admin",
      role: "admin",
      status: "active",
    });
    console.log("Seeded admin user: demo@careflow.com / CareFlow2024!");
  } else if (demoUser.role !== "admin") {
    await storage.updateUser(demoUser.id, { role: "admin", displayName: "Demo Admin" });
    console.log("Updated demo user to admin role");
  }
}
