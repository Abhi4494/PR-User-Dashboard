import type { FastifyInstance } from "fastify";
import db from "../lib/models";
import { redis } from "../lib/redis";
import { ProfileParams } from "../schemas/userDashboard";

export function registerUserDashboardRoutes(app: FastifyInstance) {
  // GET /dashboard/profile/:registrationId
  app.get("/dashboard/profile/:registrationId", async (req, reply) => {
    // 1. validate input with zod
    const { registrationId } = ProfileParams.parse(req.params);

    // 2. try cache first
    const cacheKey = `pruser:profile:${registrationId}`;
    const cached = await redis.get(cacheKey).catch(() => null);
    if (cached) return reply.send({ source: "cache", data: JSON.parse(cached) });

    // 3. query via the EXISTING Sequelize model + association (read-only)
    const profile = await db.UserProfile.findOne({
      where: { RegistrationId: registrationId },
      include: [{ model: db.Registrations, as: "registration" }],
    });

    if (!profile) return reply.code(404).send({ message: "Profile not found" });

    // 4. cache for 5 minutes (best-effort)
    await redis.set(cacheKey, JSON.stringify(profile), "EX", 300).catch(() => {});

    return reply.send({ source: "db", data: profile });
  });
}
