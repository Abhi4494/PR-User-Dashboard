import type { FastifyInstance } from "fastify";
import db from "../lib/models";
import { redis } from "../lib/redis";

export function registerUserDashboardRoutes(app: FastifyInstance) {
  // GET /dashboard/me  — current user's profile (from JWT), Redis-cached
  app.get("/dashboard/me", { preHandler: [app.authenticate] }, async (req, reply) => {
    const registrationId = req.user.registrationId;

    const cacheKey = `pruser:me:${registrationId}`;
    const cached = await redis.get(cacheKey).catch(() => null);
    if (cached) return reply.send({ source: "cache", data: JSON.parse(cached) });

    const profile = await db.UserProfile.findOne({
      where: { RegistrationId: registrationId },
      include: [
        {
          model: db.Registrations,
          as: "registration",
          attributes: ["RegistrationID", "Name", "Email", "MobileNumber"],
        },
      ],
    });

    const data = { registrationId, profile };
    await redis.set(cacheKey, JSON.stringify(data), "EX", 300).catch(() => {});
    return reply.send({ source: "db", data });
  });

  // GET /dashboard/subscriptions — current user's subscriptions (from JWT)
  app.get(
    "/dashboard/subscriptions",
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const registrationId = req.user.registrationId;

      const subscriptions = await db.UserSubscriptionMappings.findAll({
        where: { RegistrationId: registrationId },
        order: [["EndDate", "DESC"]],
      });

      return reply.send({ count: subscriptions.length, subscriptions });
    }
  );
}
