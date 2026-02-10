import { storage } from "./storage";
import { hashPassword } from "./auth";

export async function seedDatabase() {
  const demoUser = await storage.getUserByUsername("demo@careflow.com");
  if (!demoUser) {
    const hashed = await hashPassword("CareFlow2024!");
    await storage.createUser({
      username: "demo@careflow.com",
      password: hashed,
    });
    console.log("Seeded demo user: demo@careflow.com / CareFlow2024!");
  }
}
